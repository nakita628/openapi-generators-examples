import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getIndexPhpKey() {
  return ['index.php'] as const
}

export function getOcsKey() {
  return ['ocs'] as const
}

export function getPostIndexPhpAppsFederatedfilesharingCreateFederatedShareKey() {
  return ['index.php', '/index.php/apps/federatedfilesharing/createFederatedShare', 'POST'] as const
}

export function usePostIndexPhpAppsFederatedfilesharingCreateFederatedShare<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['index.php']['apps']['federatedfilesharing']['createFederatedShare']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['index.php']['apps']['federatedfilesharing']['createFederatedShare']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['index.php']['apps']['federatedfilesharing']['createFederatedShare']['post']
      >[0]
      options?: Parameters<
        (typeof client)['index.php']['apps']['federatedfilesharing']['createFederatedShare']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostIndexPhpAppsFederatedfilesharingCreateFederatedShareKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['index.php']['apps']['federatedfilesharing']['createFederatedShare']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['index.php']['apps']['federatedfilesharing']['createFederatedShare']['post']
        >[0]
        options?: Parameters<
          (typeof client)['index.php']['apps']['federatedfilesharing']['createFederatedShare']['post']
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
              (typeof client)['index.php']['apps']['federatedfilesharing']['createFederatedShare']['post']
            >[0]
            options?: Parameters<
              (typeof client)['index.php']['apps']['federatedfilesharing']['createFederatedShare']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          'index.php'
        ].apps.federatedfilesharing.createFederatedShare.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOcsV2PhpCloudSharesKey() {
  return ['ocs', '/ocs/v2.php/cloud/shares', 'POST'] as const
}

export function usePostOcsV2PhpCloudShares<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['shares']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['shares']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.ocs)['v2.php']['cloud']['shares']['post']>[0]
      options: Parameters<(typeof client.ocs)['v2.php']['cloud']['shares']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpCloudSharesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['shares']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.ocs)['v2.php']['cloud']['shares']['post']>[0]
        options: Parameters<(typeof client.ocs)['v2.php']['cloud']['shares']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.ocs)['v2.php']['cloud']['shares']['post']>[0]
            options: Parameters<(typeof client.ocs)['v2.php']['cloud']['shares']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].cloud.shares.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOcsV2PhpCloudSharesIdReshareKey() {
  return ['ocs', '/ocs/v2.php/cloud/shares/{id}/reshare', 'POST'] as const
}

export function usePostOcsV2PhpCloudSharesIdReshare<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['shares']>['reshare']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['cloud']['shares']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['cloud']['shares']>['reshare']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.ocs)['v2.php']['cloud']['shares']>['reshare']['post']
        >[0]
        options: Parameters<
          ReturnType<(typeof client.ocs)['v2.php']['cloud']['shares']>['reshare']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpCloudSharesIdReshareKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['cloud']['shares']>['reshare']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.ocs)['v2.php']['cloud']['shares']>['reshare']['post']
        >[0]
        options: Parameters<
          ReturnType<(typeof client.ocs)['v2.php']['cloud']['shares']>['reshare']['post']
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
              ReturnType<(typeof client.ocs)['v2.php']['cloud']['shares']>['reshare']['post']
            >[0]
            options: Parameters<
              ReturnType<(typeof client.ocs)['v2.php']['cloud']['shares']>['reshare']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].cloud
          .shares(params)
          .reshare.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOcsV2PhpCloudSharesIdPermissionsKey() {
  return ['ocs', '/ocs/v2.php/cloud/shares/{id}/permissions', 'POST'] as const
}

export function usePostOcsV2PhpCloudSharesIdPermissions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['cloud']['shares']>['permissions']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['cloud']['shares']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['cloud']['shares']>['permissions']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.ocs)['v2.php']['cloud']['shares']>['permissions']['post']
        >[0]
        options: Parameters<
          ReturnType<(typeof client.ocs)['v2.php']['cloud']['shares']>['permissions']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpCloudSharesIdPermissionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['cloud']['shares']>['permissions']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.ocs)['v2.php']['cloud']['shares']>['permissions']['post']
        >[0]
        options: Parameters<
          ReturnType<(typeof client.ocs)['v2.php']['cloud']['shares']>['permissions']['post']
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
              ReturnType<(typeof client.ocs)['v2.php']['cloud']['shares']>['permissions']['post']
            >[0]
            options: Parameters<
              ReturnType<(typeof client.ocs)['v2.php']['cloud']['shares']>['permissions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].cloud
          .shares(params)
          .permissions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOcsV2PhpCloudSharesIdAcceptKey() {
  return ['ocs', '/ocs/v2.php/cloud/shares/{id}/accept', 'POST'] as const
}

export function usePostOcsV2PhpCloudSharesIdAccept<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['shares']>['accept']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['cloud']['shares']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['shares']>['accept']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.ocs)['v2.php']['cloud']['shares']>['accept']['post']
        >[0]
        options: Parameters<
          ReturnType<(typeof client.ocs)['v2.php']['cloud']['shares']>['accept']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpCloudSharesIdAcceptKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['shares']>['accept']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.ocs)['v2.php']['cloud']['shares']>['accept']['post']
        >[0]
        options: Parameters<
          ReturnType<(typeof client.ocs)['v2.php']['cloud']['shares']>['accept']['post']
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
              ReturnType<(typeof client.ocs)['v2.php']['cloud']['shares']>['accept']['post']
            >[0]
            options: Parameters<
              ReturnType<(typeof client.ocs)['v2.php']['cloud']['shares']>['accept']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].cloud
          .shares(params)
          .accept.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOcsV2PhpCloudSharesIdDeclineKey() {
  return ['ocs', '/ocs/v2.php/cloud/shares/{id}/decline', 'POST'] as const
}

export function usePostOcsV2PhpCloudSharesIdDecline<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['shares']>['decline']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['cloud']['shares']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['cloud']['shares']>['decline']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.ocs)['v2.php']['cloud']['shares']>['decline']['post']
        >[0]
        options: Parameters<
          ReturnType<(typeof client.ocs)['v2.php']['cloud']['shares']>['decline']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpCloudSharesIdDeclineKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['cloud']['shares']>['decline']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.ocs)['v2.php']['cloud']['shares']>['decline']['post']
        >[0]
        options: Parameters<
          ReturnType<(typeof client.ocs)['v2.php']['cloud']['shares']>['decline']['post']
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
              ReturnType<(typeof client.ocs)['v2.php']['cloud']['shares']>['decline']['post']
            >[0]
            options: Parameters<
              ReturnType<(typeof client.ocs)['v2.php']['cloud']['shares']>['decline']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].cloud
          .shares(params)
          .decline.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOcsV2PhpCloudSharesIdUnshareKey() {
  return ['ocs', '/ocs/v2.php/cloud/shares/{id}/unshare', 'POST'] as const
}

export function usePostOcsV2PhpCloudSharesIdUnshare<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['shares']>['unshare']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['cloud']['shares']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['cloud']['shares']>['unshare']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.ocs)['v2.php']['cloud']['shares']>['unshare']['post']
        >[0]
        options: Parameters<
          ReturnType<(typeof client.ocs)['v2.php']['cloud']['shares']>['unshare']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpCloudSharesIdUnshareKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['cloud']['shares']>['unshare']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.ocs)['v2.php']['cloud']['shares']>['unshare']['post']
        >[0]
        options: Parameters<
          ReturnType<(typeof client.ocs)['v2.php']['cloud']['shares']>['unshare']['post']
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
              ReturnType<(typeof client.ocs)['v2.php']['cloud']['shares']>['unshare']['post']
            >[0]
            options: Parameters<
              ReturnType<(typeof client.ocs)['v2.php']['cloud']['shares']>['unshare']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].cloud
          .shares(params)
          .unshare.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOcsV2PhpCloudSharesIdRevokeKey() {
  return ['ocs', '/ocs/v2.php/cloud/shares/{id}/revoke', 'POST'] as const
}

export function usePostOcsV2PhpCloudSharesIdRevoke<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['shares']>['revoke']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['cloud']['shares']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['shares']>['revoke']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.ocs)['v2.php']['cloud']['shares']>['revoke']['post']
        >[0]
        options: Parameters<
          ReturnType<(typeof client.ocs)['v2.php']['cloud']['shares']>['revoke']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpCloudSharesIdRevokeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['shares']>['revoke']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.ocs)['v2.php']['cloud']['shares']>['revoke']['post']
        >[0]
        options: Parameters<
          ReturnType<(typeof client.ocs)['v2.php']['cloud']['shares']>['revoke']['post']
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
              ReturnType<(typeof client.ocs)['v2.php']['cloud']['shares']>['revoke']['post']
            >[0]
            options: Parameters<
              ReturnType<(typeof client.ocs)['v2.php']['cloud']['shares']>['revoke']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].cloud
          .shares(params)
          .revoke.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOcsV2PhpCloudSharesIdMoveKey() {
  return ['ocs', '/ocs/v2.php/cloud/shares/{id}/move', 'POST'] as const
}

export function usePostOcsV2PhpCloudSharesIdMove<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['shares']>['move']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['cloud']['shares']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['shares']>['move']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.ocs)['v2.php']['cloud']['shares']>['move']['post']
        >[0]
        options: Parameters<
          ReturnType<(typeof client.ocs)['v2.php']['cloud']['shares']>['move']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpCloudSharesIdMoveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.ocs)['v2.php']['cloud']['shares']>['move']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.ocs)['v2.php']['cloud']['shares']>['move']['post']
        >[0]
        options: Parameters<
          ReturnType<(typeof client.ocs)['v2.php']['cloud']['shares']>['move']['post']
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
              ReturnType<(typeof client.ocs)['v2.php']['cloud']['shares']>['move']['post']
            >[0]
            options: Parameters<
              ReturnType<(typeof client.ocs)['v2.php']['cloud']['shares']>['move']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].cloud
          .shares(params)
          .move.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
