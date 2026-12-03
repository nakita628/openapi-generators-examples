import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getAttachmentsKey() {
  return ['attachments'] as const
}

export function getConnectAttachmentsKey() {
  return ['connect-attachments'] as const
}

export function getConnectPeersKey() {
  return ['connect-peers'] as const
}

export function getCoreNetworksKey() {
  return ['core-networks'] as const
}

export function getGlobalNetworksKey() {
  return ['global-networks'] as const
}

export function getOrganizationsKey() {
  return ['organizations'] as const
}

export function getPeeringsKey() {
  return ['peerings'] as const
}

export function getResourcePolicyKey() {
  return ['resource-policy'] as const
}

export function getSiteToSiteVpnAttachmentsKey() {
  return ['site-to-site-vpn-attachments'] as const
}

export function getTagsKey() {
  return ['tags'] as const
}

export function getTransitGatewayPeeringsKey() {
  return ['transit-gateway-peerings'] as const
}

export function getTransitGatewayRouteTableAttachmentsKey() {
  return ['transit-gateway-route-table-attachments'] as const
}

export function getVpcAttachmentsKey() {
  return ['vpc-attachments'] as const
}

export function getPostAttachmentsAttachmentIdAcceptKey() {
  return ['attachments', '/attachments/{attachmentId}/accept', 'POST'] as const
}

export function usePostAttachmentsAttachmentIdAccept<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.attachments>['accept']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.attachments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.attachments>['accept']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.attachments>['accept']['post']>[0]
        options?: Parameters<ReturnType<typeof client.attachments>['accept']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAttachmentsAttachmentIdAcceptKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.attachments>['accept']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.attachments>['accept']['post']>[0]
        options?: Parameters<ReturnType<typeof client.attachments>['accept']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.attachments>['accept']['post']>[0]
            options?: Parameters<ReturnType<typeof client.attachments>['accept']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.attachments(params).accept.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGlobalNetworksGlobalNetworkIdConnectPeerAssociationsKey(
  params: Parameters<(typeof client)['global-networks']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['global-networks']>['connect-peer-associations']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'global-networks',
    '/global-networks/{globalNetworkId}/connect-peer-associations',
    params,
    keyArgs,
  ] as const
}

export function useGetGlobalNetworksGlobalNetworkIdConnectPeerAssociations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['global-networks']>['connect-peer-associations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['global-networks']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['global-networks']>['connect-peer-associations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['global-networks']>['connect-peer-associations']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGlobalNetworksGlobalNetworkIdConnectPeerAssociationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['global-networks']>['connect-peer-associations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['global-networks'](params)['connect-peer-associations'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGlobalNetworksGlobalNetworkIdConnectPeerAssociations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['global-networks']>['connect-peer-associations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['global-networks']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['global-networks']>['connect-peer-associations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['global-networks']>['connect-peer-associations']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGlobalNetworksGlobalNetworkIdConnectPeerAssociationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['global-networks']>['connect-peer-associations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['global-networks'](params)['connect-peer-associations'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostGlobalNetworksGlobalNetworkIdConnectPeerAssociationsKey() {
  return [
    'global-networks',
    '/global-networks/{globalNetworkId}/connect-peer-associations',
    'POST',
  ] as const
}

export function usePostGlobalNetworksGlobalNetworkIdConnectPeerAssociations<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['global-networks']>['connect-peer-associations']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['global-networks']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['global-networks']>['connect-peer-associations']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['global-networks']>['connect-peer-associations']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['global-networks']>['connect-peer-associations']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGlobalNetworksGlobalNetworkIdConnectPeerAssociationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['global-networks']>['connect-peer-associations']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['global-networks']>['connect-peer-associations']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['global-networks']>['connect-peer-associations']['post']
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
              ReturnType<(typeof client)['global-networks']>['connect-peer-associations']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['global-networks']>['connect-peer-associations']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['global-networks'](params)[
          'connect-peer-associations'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGlobalNetworksGlobalNetworkIdCustomerGatewayAssociationsKey(
  params: Parameters<(typeof client)['global-networks']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['global-networks']>['customer-gateway-associations']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'global-networks',
    '/global-networks/{globalNetworkId}/customer-gateway-associations',
    params,
    keyArgs,
  ] as const
}

export function useGetGlobalNetworksGlobalNetworkIdCustomerGatewayAssociations<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['global-networks']>['customer-gateway-associations']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['global-networks']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['global-networks']>['customer-gateway-associations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['global-networks']>['customer-gateway-associations']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGlobalNetworksGlobalNetworkIdCustomerGatewayAssociationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['global-networks']>['customer-gateway-associations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['global-networks'](params)['customer-gateway-associations'].get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGlobalNetworksGlobalNetworkIdCustomerGatewayAssociations<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['global-networks']>['customer-gateway-associations']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['global-networks']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['global-networks']>['customer-gateway-associations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['global-networks']>['customer-gateway-associations']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGlobalNetworksGlobalNetworkIdCustomerGatewayAssociationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['global-networks']>['customer-gateway-associations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['global-networks'](params)['customer-gateway-associations'].get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostGlobalNetworksGlobalNetworkIdCustomerGatewayAssociationsKey() {
  return [
    'global-networks',
    '/global-networks/{globalNetworkId}/customer-gateway-associations',
    'POST',
  ] as const
}

export function usePostGlobalNetworksGlobalNetworkIdCustomerGatewayAssociations<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['global-networks']>['customer-gateway-associations']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['global-networks']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['global-networks']>['customer-gateway-associations']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['global-networks']>['customer-gateway-associations']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['global-networks']>['customer-gateway-associations']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGlobalNetworksGlobalNetworkIdCustomerGatewayAssociationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['global-networks']>['customer-gateway-associations']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['global-networks']>['customer-gateway-associations']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['global-networks']>['customer-gateway-associations']['post']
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
              ReturnType<
                (typeof client)['global-networks']
              >['customer-gateway-associations']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client)['global-networks']
              >['customer-gateway-associations']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['global-networks'](params)[
          'customer-gateway-associations'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGlobalNetworksGlobalNetworkIdLinkAssociationsKey(
  params: Parameters<(typeof client)['global-networks']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['global-networks']>['link-associations']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'global-networks',
    '/global-networks/{globalNetworkId}/link-associations',
    params,
    keyArgs,
  ] as const
}

export function useGetGlobalNetworksGlobalNetworkIdLinkAssociations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['global-networks']>['link-associations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['global-networks']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['global-networks']>['link-associations']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['global-networks']>['link-associations']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGlobalNetworksGlobalNetworkIdLinkAssociationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['global-networks']>['link-associations']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['global-networks'](params)['link-associations'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGlobalNetworksGlobalNetworkIdLinkAssociations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['global-networks']>['link-associations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['global-networks']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['global-networks']>['link-associations']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['global-networks']>['link-associations']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGlobalNetworksGlobalNetworkIdLinkAssociationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['global-networks']>['link-associations']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['global-networks'](params)['link-associations'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostGlobalNetworksGlobalNetworkIdLinkAssociationsKey() {
  return [
    'global-networks',
    '/global-networks/{globalNetworkId}/link-associations',
    'POST',
  ] as const
}

export function usePostGlobalNetworksGlobalNetworkIdLinkAssociations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['global-networks']>['link-associations']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['global-networks']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['global-networks']>['link-associations']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['global-networks']>['link-associations']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['global-networks']>['link-associations']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGlobalNetworksGlobalNetworkIdLinkAssociationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['global-networks']>['link-associations']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['global-networks']>['link-associations']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['global-networks']>['link-associations']['post']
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
              ReturnType<(typeof client)['global-networks']>['link-associations']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['global-networks']>['link-associations']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['global-networks'](params)['link-associations'].post(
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

export function getGetGlobalNetworksGlobalNetworkIdTransitGatewayConnectPeerAssociationsKey(
  params: Parameters<(typeof client)['global-networks']>[0],
  options?: Parameters<
    ReturnType<
      (typeof client)['global-networks']
    >['transit-gateway-connect-peer-associations']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'global-networks',
    '/global-networks/{globalNetworkId}/transit-gateway-connect-peer-associations',
    params,
    keyArgs,
  ] as const
}

export function useGetGlobalNetworksGlobalNetworkIdTransitGatewayConnectPeerAssociations<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['global-networks']
        >['transit-gateway-connect-peer-associations']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['global-networks']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['global-networks']
            >['transit-gateway-connect-peer-associations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client)['global-networks']
      >['transit-gateway-connect-peer-associations']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGlobalNetworksGlobalNetworkIdTransitGatewayConnectPeerAssociationsKey(
            params,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['global-networks']
            >['transit-gateway-connect-peer-associations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['global-networks'](params)['transit-gateway-connect-peer-associations'].get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGlobalNetworksGlobalNetworkIdTransitGatewayConnectPeerAssociations<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['global-networks']
        >['transit-gateway-connect-peer-associations']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['global-networks']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['global-networks']
            >['transit-gateway-connect-peer-associations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client)['global-networks']
      >['transit-gateway-connect-peer-associations']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGlobalNetworksGlobalNetworkIdTransitGatewayConnectPeerAssociationsKey(
            params,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['global-networks']
            >['transit-gateway-connect-peer-associations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['global-networks'](params)['transit-gateway-connect-peer-associations'].get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostGlobalNetworksGlobalNetworkIdTransitGatewayConnectPeerAssociationsKey() {
  return [
    'global-networks',
    '/global-networks/{globalNetworkId}/transit-gateway-connect-peer-associations',
    'POST',
  ] as const
}

export function usePostGlobalNetworksGlobalNetworkIdTransitGatewayConnectPeerAssociations<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['global-networks']
        >['transit-gateway-connect-peer-associations']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['global-networks']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['global-networks']
            >['transit-gateway-connect-peer-associations']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client)['global-networks']
          >['transit-gateway-connect-peer-associations']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client)['global-networks']
          >['transit-gateway-connect-peer-associations']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostGlobalNetworksGlobalNetworkIdTransitGatewayConnectPeerAssociationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['global-networks']
            >['transit-gateway-connect-peer-associations']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client)['global-networks']
          >['transit-gateway-connect-peer-associations']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client)['global-networks']
          >['transit-gateway-connect-peer-associations']['post']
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
              ReturnType<
                (typeof client)['global-networks']
              >['transit-gateway-connect-peer-associations']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client)['global-networks']
              >['transit-gateway-connect-peer-associations']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['global-networks'](params)[
          'transit-gateway-connect-peer-associations'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostConnectAttachmentsKey() {
  return ['connect-attachments', '/connect-attachments', 'POST'] as const
}

export function usePostConnectAttachments<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['connect-attachments']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['connect-attachments']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['connect-attachments']['post']>[0]
      options?: Parameters<(typeof client)['connect-attachments']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostConnectAttachmentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['connect-attachments']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['connect-attachments']['post']>[0]
        options?: Parameters<(typeof client)['connect-attachments']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['connect-attachments']['post']>[0]
            options?: Parameters<(typeof client)['connect-attachments']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['connect-attachments'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetConnectPeersKey(
  options?: Parameters<(typeof client)['connect-peers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['connect-peers', '/connect-peers', keyArgs] as const
}

export function useGetConnectPeers<
  TError = Exclude<Awaited<ReturnType<(typeof client)['connect-peers']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['connect-peers']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['connect-peers']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConnectPeersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['connect-peers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['connect-peers'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetConnectPeers<
  TError = Exclude<Awaited<ReturnType<(typeof client)['connect-peers']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['connect-peers']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['connect-peers']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConnectPeersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['connect-peers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['connect-peers'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostConnectPeersKey() {
  return ['connect-peers', '/connect-peers', 'POST'] as const
}

export function usePostConnectPeers<
  TError = Exclude<Awaited<ReturnType<(typeof client)['connect-peers']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['connect-peers']['post']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['connect-peers']['post']>[0]
      options?: Parameters<(typeof client)['connect-peers']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostConnectPeersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['connect-peers']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['connect-peers']['post']>[0]
        options?: Parameters<(typeof client)['connect-peers']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['connect-peers']['post']>[0]
            options?: Parameters<(typeof client)['connect-peers']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['connect-peers'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGlobalNetworksGlobalNetworkIdConnectionsKey(
  params: Parameters<(typeof client)['global-networks']>[0],
  options?: Parameters<ReturnType<(typeof client)['global-networks']>['connections']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'global-networks',
    '/global-networks/{globalNetworkId}/connections',
    params,
    keyArgs,
  ] as const
}

export function useGetGlobalNetworksGlobalNetworkIdConnections<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['global-networks']>['connections']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['global-networks']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['global-networks']>['connections']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['global-networks']>['connections']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGlobalNetworksGlobalNetworkIdConnectionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['global-networks']>['connections']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['global-networks'](params).connections.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGlobalNetworksGlobalNetworkIdConnections<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['global-networks']>['connections']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['global-networks']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['global-networks']>['connections']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['global-networks']>['connections']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGlobalNetworksGlobalNetworkIdConnectionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['global-networks']>['connections']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['global-networks'](params).connections.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostGlobalNetworksGlobalNetworkIdConnectionsKey() {
  return ['global-networks', '/global-networks/{globalNetworkId}/connections', 'POST'] as const
}

export function usePostGlobalNetworksGlobalNetworkIdConnections<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['global-networks']>['connections']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['global-networks']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['global-networks']>['connections']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['global-networks']>['connections']['post']>[0]
        options?: Parameters<
          ReturnType<(typeof client)['global-networks']>['connections']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGlobalNetworksGlobalNetworkIdConnectionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['global-networks']>['connections']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['global-networks']>['connections']['post']>[0]
        options?: Parameters<
          ReturnType<(typeof client)['global-networks']>['connections']['post']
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
              ReturnType<(typeof client)['global-networks']>['connections']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['global-networks']>['connections']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['global-networks'](params).connections.post(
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

export function getGetCoreNetworksKey(
  options?: Parameters<(typeof client)['core-networks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['core-networks', '/core-networks', keyArgs] as const
}

export function useGetCoreNetworks<
  TError = Exclude<Awaited<ReturnType<(typeof client)['core-networks']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['core-networks']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['core-networks']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCoreNetworksKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['core-networks']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['core-networks'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCoreNetworks<
  TError = Exclude<Awaited<ReturnType<(typeof client)['core-networks']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['core-networks']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['core-networks']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCoreNetworksKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['core-networks']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['core-networks'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCoreNetworksKey() {
  return ['core-networks', '/core-networks', 'POST'] as const
}

export function usePostCoreNetworks<
  TError = Exclude<Awaited<ReturnType<(typeof client)['core-networks']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['core-networks']['post']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['core-networks']['post']>[0]
      options?: Parameters<(typeof client)['core-networks']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCoreNetworksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['core-networks']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['core-networks']['post']>[0]
        options?: Parameters<(typeof client)['core-networks']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['core-networks']['post']>[0]
            options?: Parameters<(typeof client)['core-networks']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['core-networks'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGlobalNetworksGlobalNetworkIdDevicesKey(
  params: Parameters<(typeof client)['global-networks']>[0],
  options?: Parameters<ReturnType<(typeof client)['global-networks']>['devices']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['global-networks', '/global-networks/{globalNetworkId}/devices', params, keyArgs] as const
}

export function useGetGlobalNetworksGlobalNetworkIdDevices<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['global-networks']>['devices']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['global-networks']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['global-networks']>['devices']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['global-networks']>['devices']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGlobalNetworksGlobalNetworkIdDevicesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['global-networks']>['devices']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['global-networks'](params).devices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGlobalNetworksGlobalNetworkIdDevices<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['global-networks']>['devices']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['global-networks']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['global-networks']>['devices']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['global-networks']>['devices']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGlobalNetworksGlobalNetworkIdDevicesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['global-networks']>['devices']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['global-networks'](params).devices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostGlobalNetworksGlobalNetworkIdDevicesKey() {
  return ['global-networks', '/global-networks/{globalNetworkId}/devices', 'POST'] as const
}

export function usePostGlobalNetworksGlobalNetworkIdDevices<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['global-networks']>['devices']['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['global-networks']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['global-networks']>['devices']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['global-networks']>['devices']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['global-networks']>['devices']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGlobalNetworksGlobalNetworkIdDevicesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['global-networks']>['devices']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['global-networks']>['devices']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['global-networks']>['devices']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['global-networks']>['devices']['post']>[0]
            options?: Parameters<
              ReturnType<(typeof client)['global-networks']>['devices']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['global-networks'](params).devices.post(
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

export function getGetGlobalNetworksKey(
  options?: Parameters<(typeof client)['global-networks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['global-networks', '/global-networks', keyArgs] as const
}

export function useGetGlobalNetworks<
  TError = Exclude<Awaited<ReturnType<(typeof client)['global-networks']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['global-networks']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['global-networks']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGlobalNetworksKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['global-networks']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['global-networks'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGlobalNetworks<
  TError = Exclude<Awaited<ReturnType<(typeof client)['global-networks']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['global-networks']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['global-networks']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGlobalNetworksKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['global-networks']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['global-networks'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostGlobalNetworksKey() {
  return ['global-networks', '/global-networks', 'POST'] as const
}

export function usePostGlobalNetworks<
  TError = Exclude<Awaited<ReturnType<(typeof client)['global-networks']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['global-networks']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['global-networks']['post']>[0]
      options?: Parameters<(typeof client)['global-networks']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGlobalNetworksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['global-networks']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['global-networks']['post']>[0]
        options?: Parameters<(typeof client)['global-networks']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['global-networks']['post']>[0]
            options?: Parameters<(typeof client)['global-networks']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['global-networks'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGlobalNetworksGlobalNetworkIdLinksKey(
  params: Parameters<(typeof client)['global-networks']>[0],
  options?: Parameters<ReturnType<(typeof client)['global-networks']>['links']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['global-networks', '/global-networks/{globalNetworkId}/links', params, keyArgs] as const
}

export function useGetGlobalNetworksGlobalNetworkIdLinks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['global-networks']>['links']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['global-networks']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['global-networks']>['links']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['global-networks']>['links']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGlobalNetworksGlobalNetworkIdLinksKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['global-networks']>['links']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['global-networks'](params).links.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGlobalNetworksGlobalNetworkIdLinks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['global-networks']>['links']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['global-networks']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['global-networks']>['links']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['global-networks']>['links']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGlobalNetworksGlobalNetworkIdLinksKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['global-networks']>['links']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['global-networks'](params).links.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostGlobalNetworksGlobalNetworkIdLinksKey() {
  return ['global-networks', '/global-networks/{globalNetworkId}/links', 'POST'] as const
}

export function usePostGlobalNetworksGlobalNetworkIdLinks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['global-networks']>['links']['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['global-networks']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['global-networks']>['links']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['global-networks']>['links']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['global-networks']>['links']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGlobalNetworksGlobalNetworkIdLinksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['global-networks']>['links']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['global-networks']>['links']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['global-networks']>['links']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['global-networks']>['links']['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['global-networks']>['links']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['global-networks'](params).links.post(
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

export function getGetGlobalNetworksGlobalNetworkIdSitesKey(
  params: Parameters<(typeof client)['global-networks']>[0],
  options?: Parameters<ReturnType<(typeof client)['global-networks']>['sites']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['global-networks', '/global-networks/{globalNetworkId}/sites', params, keyArgs] as const
}

export function useGetGlobalNetworksGlobalNetworkIdSites<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['global-networks']>['sites']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['global-networks']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['global-networks']>['sites']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['global-networks']>['sites']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGlobalNetworksGlobalNetworkIdSitesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['global-networks']>['sites']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['global-networks'](params).sites.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGlobalNetworksGlobalNetworkIdSites<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['global-networks']>['sites']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['global-networks']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['global-networks']>['sites']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['global-networks']>['sites']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGlobalNetworksGlobalNetworkIdSitesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['global-networks']>['sites']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['global-networks'](params).sites.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostGlobalNetworksGlobalNetworkIdSitesKey() {
  return ['global-networks', '/global-networks/{globalNetworkId}/sites', 'POST'] as const
}

export function usePostGlobalNetworksGlobalNetworkIdSites<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['global-networks']>['sites']['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['global-networks']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['global-networks']>['sites']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['global-networks']>['sites']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['global-networks']>['sites']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGlobalNetworksGlobalNetworkIdSitesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['global-networks']>['sites']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['global-networks']>['sites']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['global-networks']>['sites']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['global-networks']>['sites']['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['global-networks']>['sites']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['global-networks'](params).sites.post(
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

export function getPostSiteToSiteVpnAttachmentsKey() {
  return ['site-to-site-vpn-attachments', '/site-to-site-vpn-attachments', 'POST'] as const
}

export function usePostSiteToSiteVpnAttachments<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['site-to-site-vpn-attachments']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['site-to-site-vpn-attachments']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['site-to-site-vpn-attachments']['post']>[0]
      options?: Parameters<(typeof client)['site-to-site-vpn-attachments']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSiteToSiteVpnAttachmentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['site-to-site-vpn-attachments']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['site-to-site-vpn-attachments']['post']>[0]
        options?: Parameters<(typeof client)['site-to-site-vpn-attachments']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['site-to-site-vpn-attachments']['post']>[0]
            options?: Parameters<(typeof client)['site-to-site-vpn-attachments']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['site-to-site-vpn-attachments'].post(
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

export function getPostTransitGatewayPeeringsKey() {
  return ['transit-gateway-peerings', '/transit-gateway-peerings', 'POST'] as const
}

export function usePostTransitGatewayPeerings<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['transit-gateway-peerings']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['transit-gateway-peerings']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['transit-gateway-peerings']['post']>[0]
      options?: Parameters<(typeof client)['transit-gateway-peerings']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTransitGatewayPeeringsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['transit-gateway-peerings']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['transit-gateway-peerings']['post']>[0]
        options?: Parameters<(typeof client)['transit-gateway-peerings']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['transit-gateway-peerings']['post']>[0]
            options?: Parameters<(typeof client)['transit-gateway-peerings']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['transit-gateway-peerings'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTransitGatewayRouteTableAttachmentsKey() {
  return [
    'transit-gateway-route-table-attachments',
    '/transit-gateway-route-table-attachments',
    'POST',
  ] as const
}

export function usePostTransitGatewayRouteTableAttachments<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['transit-gateway-route-table-attachments']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['transit-gateway-route-table-attachments']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['transit-gateway-route-table-attachments']['post']>[0]
      options?: Parameters<(typeof client)['transit-gateway-route-table-attachments']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTransitGatewayRouteTableAttachmentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['transit-gateway-route-table-attachments']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['transit-gateway-route-table-attachments']['post']>[0]
        options?: Parameters<(typeof client)['transit-gateway-route-table-attachments']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['transit-gateway-route-table-attachments']['post']>[0]
            options?: Parameters<
              (typeof client)['transit-gateway-route-table-attachments']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['transit-gateway-route-table-attachments'].post(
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

export function getPostVpcAttachmentsKey() {
  return ['vpc-attachments', '/vpc-attachments', 'POST'] as const
}

export function usePostVpcAttachments<
  TError = Exclude<Awaited<ReturnType<(typeof client)['vpc-attachments']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['vpc-attachments']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['vpc-attachments']['post']>[0]
      options?: Parameters<(typeof client)['vpc-attachments']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostVpcAttachmentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['vpc-attachments']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['vpc-attachments']['post']>[0]
        options?: Parameters<(typeof client)['vpc-attachments']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['vpc-attachments']['post']>[0]
            options?: Parameters<(typeof client)['vpc-attachments']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['vpc-attachments'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAttachmentsAttachmentIdKey() {
  return ['attachments', '/attachments/{attachmentId}', 'DELETE'] as const
}

export function useDeleteAttachmentsAttachmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.attachments>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.attachments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.attachments>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.attachments>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.attachments>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAttachmentsAttachmentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.attachments>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.attachments>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.attachments>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.attachments>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.attachments>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.attachments(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetConnectPeersConnectPeerIdKey(
  params: Parameters<(typeof client)['connect-peers']>[0],
) {
  return ['connect-peers', '/connect-peers/{connectPeerId}', params] as const
}

export function useGetConnectPeersConnectPeerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['connect-peers']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['connect-peers']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['connect-peers']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['connect-peers']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConnectPeersConnectPeerIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['connect-peers']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['connect-peers'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetConnectPeersConnectPeerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['connect-peers']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['connect-peers']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['connect-peers']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['connect-peers']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConnectPeersConnectPeerIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['connect-peers']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['connect-peers'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteConnectPeersConnectPeerIdKey() {
  return ['connect-peers', '/connect-peers/{connectPeerId}', 'DELETE'] as const
}

export function useDeleteConnectPeersConnectPeerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['connect-peers']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['connect-peers']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['connect-peers']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['connect-peers']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['connect-peers']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteConnectPeersConnectPeerIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['connect-peers']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['connect-peers']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['connect-peers']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client)['connect-peers']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['connect-peers']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client['connect-peers'](params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteGlobalNetworksGlobalNetworkIdConnectionsConnectionIdKey() {
  return [
    'global-networks',
    '/global-networks/{globalNetworkId}/connections/{connectionId}',
    'DELETE',
  ] as const
}

export function useDeleteGlobalNetworksGlobalNetworkIdConnectionsConnectionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['global-networks']>['connections']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['global-networks']>[0],
  params2: Parameters<ReturnType<(typeof client)['global-networks']>['connections']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['global-networks']>['connections']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['global-networks']>['connections']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['global-networks']>['connections']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteGlobalNetworksGlobalNetworkIdConnectionsConnectionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['global-networks']>['connections']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['global-networks']>['connections']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['global-networks']>['connections']>['delete']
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
              ReturnType<ReturnType<(typeof client)['global-networks']>['connections']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['global-networks']>['connections']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['global-networks'](params)
          .connections(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchGlobalNetworksGlobalNetworkIdConnectionsConnectionIdKey() {
  return [
    'global-networks',
    '/global-networks/{globalNetworkId}/connections/{connectionId}',
    'PATCH',
  ] as const
}

export function usePatchGlobalNetworksGlobalNetworkIdConnectionsConnectionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['global-networks']>['connections']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['global-networks']>[0],
  params2: Parameters<ReturnType<(typeof client)['global-networks']>['connections']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['global-networks']>['connections']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client)['global-networks']>['connections']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['global-networks']>['connections']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchGlobalNetworksGlobalNetworkIdConnectionsConnectionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['global-networks']>['connections']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client)['global-networks']>['connections']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['global-networks']>['connections']>['patch']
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
              ReturnType<ReturnType<(typeof client)['global-networks']>['connections']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['global-networks']>['connections']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['global-networks'](params)
          .connections(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCoreNetworksCoreNetworkIdKey(
  params: Parameters<(typeof client)['core-networks']>[0],
) {
  return ['core-networks', '/core-networks/{coreNetworkId}', params] as const
}

export function useGetCoreNetworksCoreNetworkId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['core-networks']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['core-networks']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['core-networks']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['core-networks']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCoreNetworksCoreNetworkIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['core-networks']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['core-networks'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCoreNetworksCoreNetworkId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['core-networks']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['core-networks']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['core-networks']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['core-networks']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCoreNetworksCoreNetworkIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['core-networks']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['core-networks'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteCoreNetworksCoreNetworkIdKey() {
  return ['core-networks', '/core-networks/{coreNetworkId}', 'DELETE'] as const
}

export function useDeleteCoreNetworksCoreNetworkId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['core-networks']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['core-networks']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['core-networks']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['core-networks']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['core-networks']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCoreNetworksCoreNetworkIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['core-networks']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['core-networks']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['core-networks']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client)['core-networks']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['core-networks']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client['core-networks'](params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchCoreNetworksCoreNetworkIdKey() {
  return ['core-networks', '/core-networks/{coreNetworkId}', 'PATCH'] as const
}

export function usePatchCoreNetworksCoreNetworkId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['core-networks']>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['core-networks']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['core-networks']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['core-networks']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client)['core-networks']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchCoreNetworksCoreNetworkIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['core-networks']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['core-networks']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client)['core-networks']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['core-networks']>['patch']>[0]
            options?: Parameters<ReturnType<(typeof client)['core-networks']>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client['core-networks'](params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteCoreNetworksCoreNetworkIdCoreNetworkPolicyVersionsPolicyVersionIdKey() {
  return [
    'core-networks',
    '/core-networks/{coreNetworkId}/core-network-policy-versions/{policyVersionId}',
    'DELETE',
  ] as const
}

export function useDeleteCoreNetworksCoreNetworkIdCoreNetworkPolicyVersionsPolicyVersionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['core-networks']>['core-network-policy-versions']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['core-networks']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['core-networks']>['core-network-policy-versions']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['core-networks']>['core-network-policy-versions']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['core-networks']>['core-network-policy-versions']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['core-networks']>['core-network-policy-versions']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteCoreNetworksCoreNetworkIdCoreNetworkPolicyVersionsPolicyVersionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['core-networks']>['core-network-policy-versions']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['core-networks']>['core-network-policy-versions']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['core-networks']>['core-network-policy-versions']
          >['delete']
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
              ReturnType<
                ReturnType<(typeof client)['core-networks']>['core-network-policy-versions']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client)['core-networks']>['core-network-policy-versions']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['core-networks'](params)
          ['core-network-policy-versions'](params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteGlobalNetworksGlobalNetworkIdDevicesDeviceIdKey() {
  return [
    'global-networks',
    '/global-networks/{globalNetworkId}/devices/{deviceId}',
    'DELETE',
  ] as const
}

export function useDeleteGlobalNetworksGlobalNetworkIdDevicesDeviceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['global-networks']>['devices']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['global-networks']>[0],
  params2: Parameters<ReturnType<(typeof client)['global-networks']>['devices']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['global-networks']>['devices']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['global-networks']>['devices']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['global-networks']>['devices']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteGlobalNetworksGlobalNetworkIdDevicesDeviceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['global-networks']>['devices']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['global-networks']>['devices']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['global-networks']>['devices']>['delete']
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
              ReturnType<ReturnType<(typeof client)['global-networks']>['devices']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['global-networks']>['devices']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['global-networks'](params)
          .devices(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchGlobalNetworksGlobalNetworkIdDevicesDeviceIdKey() {
  return [
    'global-networks',
    '/global-networks/{globalNetworkId}/devices/{deviceId}',
    'PATCH',
  ] as const
}

export function usePatchGlobalNetworksGlobalNetworkIdDevicesDeviceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['global-networks']>['devices']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['global-networks']>[0],
  params2: Parameters<ReturnType<(typeof client)['global-networks']>['devices']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['global-networks']>['devices']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client)['global-networks']>['devices']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['global-networks']>['devices']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchGlobalNetworksGlobalNetworkIdDevicesDeviceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['global-networks']>['devices']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client)['global-networks']>['devices']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['global-networks']>['devices']>['patch']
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
              ReturnType<ReturnType<(typeof client)['global-networks']>['devices']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['global-networks']>['devices']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['global-networks'](params)
          .devices(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteGlobalNetworksGlobalNetworkIdKey() {
  return ['global-networks', '/global-networks/{globalNetworkId}', 'DELETE'] as const
}

export function useDeleteGlobalNetworksGlobalNetworkId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['global-networks']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['global-networks']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['global-networks']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['global-networks']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['global-networks']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteGlobalNetworksGlobalNetworkIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['global-networks']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['global-networks']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['global-networks']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client)['global-networks']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['global-networks']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client['global-networks'](params).delete(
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

export function getPatchGlobalNetworksGlobalNetworkIdKey() {
  return ['global-networks', '/global-networks/{globalNetworkId}', 'PATCH'] as const
}

export function usePatchGlobalNetworksGlobalNetworkId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['global-networks']>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['global-networks']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['global-networks']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['global-networks']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client)['global-networks']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchGlobalNetworksGlobalNetworkIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['global-networks']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['global-networks']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client)['global-networks']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['global-networks']>['patch']>[0]
            options?: Parameters<ReturnType<(typeof client)['global-networks']>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client['global-networks'](params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteGlobalNetworksGlobalNetworkIdLinksLinkIdKey() {
  return ['global-networks', '/global-networks/{globalNetworkId}/links/{linkId}', 'DELETE'] as const
}

export function useDeleteGlobalNetworksGlobalNetworkIdLinksLinkId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['global-networks']>['links']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['global-networks']>[0],
  params2: Parameters<ReturnType<(typeof client)['global-networks']>['links']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['global-networks']>['links']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['global-networks']>['links']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['global-networks']>['links']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteGlobalNetworksGlobalNetworkIdLinksLinkIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['global-networks']>['links']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['global-networks']>['links']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['global-networks']>['links']>['delete']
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
              ReturnType<ReturnType<(typeof client)['global-networks']>['links']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['global-networks']>['links']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['global-networks'](params)
          .links(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchGlobalNetworksGlobalNetworkIdLinksLinkIdKey() {
  return ['global-networks', '/global-networks/{globalNetworkId}/links/{linkId}', 'PATCH'] as const
}

export function usePatchGlobalNetworksGlobalNetworkIdLinksLinkId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['global-networks']>['links']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['global-networks']>[0],
  params2: Parameters<ReturnType<(typeof client)['global-networks']>['links']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['global-networks']>['links']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client)['global-networks']>['links']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['global-networks']>['links']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchGlobalNetworksGlobalNetworkIdLinksLinkIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['global-networks']>['links']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client)['global-networks']>['links']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['global-networks']>['links']>['patch']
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
              ReturnType<ReturnType<(typeof client)['global-networks']>['links']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['global-networks']>['links']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['global-networks'](params)
          .links(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeletePeeringsPeeringIdKey() {
  return ['peerings', '/peerings/{peeringId}', 'DELETE'] as const
}

export function useDeletePeeringsPeeringId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.peerings>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.peerings>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.peerings>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.peerings>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.peerings>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeletePeeringsPeeringIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.peerings>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.peerings>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.peerings>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.peerings>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.peerings>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.peerings(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetResourcePolicyResourceArnKey(
  params: Parameters<(typeof client)['resource-policy']>[0],
) {
  return ['resource-policy', '/resource-policy/{resourceArn}', params] as const
}

export function useGetResourcePolicyResourceArn<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['resource-policy']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['resource-policy']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['resource-policy']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['resource-policy']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetResourcePolicyResourceArnKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['resource-policy']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['resource-policy'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetResourcePolicyResourceArn<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['resource-policy']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['resource-policy']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['resource-policy']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['resource-policy']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetResourcePolicyResourceArnKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['resource-policy']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['resource-policy'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostResourcePolicyResourceArnKey() {
  return ['resource-policy', '/resource-policy/{resourceArn}', 'POST'] as const
}

export function usePostResourcePolicyResourceArn<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['resource-policy']>['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['resource-policy']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['resource-policy']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['resource-policy']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['resource-policy']>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostResourcePolicyResourceArnKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['resource-policy']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['resource-policy']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['resource-policy']>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['resource-policy']>['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['resource-policy']>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['resource-policy'](params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteResourcePolicyResourceArnKey() {
  return ['resource-policy', '/resource-policy/{resourceArn}', 'DELETE'] as const
}

export function useDeleteResourcePolicyResourceArn<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['resource-policy']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['resource-policy']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['resource-policy']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['resource-policy']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['resource-policy']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteResourcePolicyResourceArnKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['resource-policy']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['resource-policy']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['resource-policy']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client)['resource-policy']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['resource-policy']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client['resource-policy'](params).delete(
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

export function getDeleteGlobalNetworksGlobalNetworkIdSitesSiteIdKey() {
  return ['global-networks', '/global-networks/{globalNetworkId}/sites/{siteId}', 'DELETE'] as const
}

export function useDeleteGlobalNetworksGlobalNetworkIdSitesSiteId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['global-networks']>['sites']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['global-networks']>[0],
  params2: Parameters<ReturnType<(typeof client)['global-networks']>['sites']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['global-networks']>['sites']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['global-networks']>['sites']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['global-networks']>['sites']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteGlobalNetworksGlobalNetworkIdSitesSiteIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['global-networks']>['sites']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['global-networks']>['sites']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['global-networks']>['sites']>['delete']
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
              ReturnType<ReturnType<(typeof client)['global-networks']>['sites']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['global-networks']>['sites']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['global-networks'](params)
          .sites(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchGlobalNetworksGlobalNetworkIdSitesSiteIdKey() {
  return ['global-networks', '/global-networks/{globalNetworkId}/sites/{siteId}', 'PATCH'] as const
}

export function usePatchGlobalNetworksGlobalNetworkIdSitesSiteId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['global-networks']>['sites']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['global-networks']>[0],
  params2: Parameters<ReturnType<(typeof client)['global-networks']>['sites']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['global-networks']>['sites']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client)['global-networks']>['sites']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['global-networks']>['sites']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchGlobalNetworksGlobalNetworkIdSitesSiteIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['global-networks']>['sites']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client)['global-networks']>['sites']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['global-networks']>['sites']>['patch']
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
              ReturnType<ReturnType<(typeof client)['global-networks']>['sites']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['global-networks']>['sites']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['global-networks'](params)
          .sites(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteGlobalNetworksGlobalNetworkIdTransitGatewayRegistrationsTransitGatewayArnKey() {
  return [
    'global-networks',
    '/global-networks/{globalNetworkId}/transit-gateway-registrations/{transitGatewayArn}',
    'DELETE',
  ] as const
}

export function useDeleteGlobalNetworksGlobalNetworkIdTransitGatewayRegistrationsTransitGatewayArn<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['global-networks']>['transit-gateway-registrations']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['global-networks']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['global-networks']>['transit-gateway-registrations']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['global-networks']>['transit-gateway-registrations']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['global-networks']>['transit-gateway-registrations']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['global-networks']>['transit-gateway-registrations']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getDeleteGlobalNetworksGlobalNetworkIdTransitGatewayRegistrationsTransitGatewayArnKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['global-networks']>['transit-gateway-registrations']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['global-networks']>['transit-gateway-registrations']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['global-networks']>['transit-gateway-registrations']
          >['delete']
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
              ReturnType<
                ReturnType<(typeof client)['global-networks']>['transit-gateway-registrations']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client)['global-networks']>['transit-gateway-registrations']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['global-networks'](params)
          ['transit-gateway-registrations'](params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteGlobalNetworksGlobalNetworkIdConnectPeerAssociationsConnectPeerIdKey() {
  return [
    'global-networks',
    '/global-networks/{globalNetworkId}/connect-peer-associations/{connectPeerId}',
    'DELETE',
  ] as const
}

export function useDeleteGlobalNetworksGlobalNetworkIdConnectPeerAssociationsConnectPeerId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['global-networks']>['connect-peer-associations']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['global-networks']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['global-networks']>['connect-peer-associations']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['global-networks']>['connect-peer-associations']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['global-networks']>['connect-peer-associations']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['global-networks']>['connect-peer-associations']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteGlobalNetworksGlobalNetworkIdConnectPeerAssociationsConnectPeerIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['global-networks']>['connect-peer-associations']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['global-networks']>['connect-peer-associations']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['global-networks']>['connect-peer-associations']
          >['delete']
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
              ReturnType<
                ReturnType<(typeof client)['global-networks']>['connect-peer-associations']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client)['global-networks']>['connect-peer-associations']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['global-networks'](params)
          ['connect-peer-associations'](params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteGlobalNetworksGlobalNetworkIdCustomerGatewayAssociationsCustomerGatewayArnKey() {
  return [
    'global-networks',
    '/global-networks/{globalNetworkId}/customer-gateway-associations/{customerGatewayArn}',
    'DELETE',
  ] as const
}

export function useDeleteGlobalNetworksGlobalNetworkIdCustomerGatewayAssociationsCustomerGatewayArn<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['global-networks']>['customer-gateway-associations']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['global-networks']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['global-networks']>['customer-gateway-associations']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['global-networks']>['customer-gateway-associations']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['global-networks']>['customer-gateway-associations']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['global-networks']>['customer-gateway-associations']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getDeleteGlobalNetworksGlobalNetworkIdCustomerGatewayAssociationsCustomerGatewayArnKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['global-networks']>['customer-gateway-associations']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['global-networks']>['customer-gateway-associations']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['global-networks']>['customer-gateway-associations']
          >['delete']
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
              ReturnType<
                ReturnType<(typeof client)['global-networks']>['customer-gateway-associations']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client)['global-networks']>['customer-gateway-associations']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['global-networks'](params)
          ['customer-gateway-associations'](params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteGlobalNetworksGlobalNetworkIdLinkAssociationsDeviceIdLinkIdKey() {
  return [
    'global-networks',
    '/global-networks/{globalNetworkId}/link-associations#deviceId&linkId',
    'DELETE',
  ] as const
}

export function useDeleteGlobalNetworksGlobalNetworkIdLinkAssociationsDeviceIdLinkId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['global-networks']
        >['link-associations#deviceId&linkId']['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['global-networks']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['global-networks']
            >['link-associations#deviceId&linkId']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            (typeof client)['global-networks']
          >['link-associations#deviceId&linkId']['delete']
        >[0]
        options: Parameters<
          ReturnType<
            (typeof client)['global-networks']
          >['link-associations#deviceId&linkId']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteGlobalNetworksGlobalNetworkIdLinkAssociationsDeviceIdLinkIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['global-networks']
            >['link-associations#deviceId&linkId']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            (typeof client)['global-networks']
          >['link-associations#deviceId&linkId']['delete']
        >[0]
        options: Parameters<
          ReturnType<
            (typeof client)['global-networks']
          >['link-associations#deviceId&linkId']['delete']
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
              ReturnType<
                (typeof client)['global-networks']
              >['link-associations#deviceId&linkId']['delete']
            >[0]
            options: Parameters<
              ReturnType<
                (typeof client)['global-networks']
              >['link-associations#deviceId&linkId']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['global-networks'](params)[
          'link-associations#deviceId&linkId'
        ].delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteGlobalNetworksGlobalNetworkIdTransitGatewayConnectPeerAssociationsTransitGatewayConnectPeerArnKey() {
  return [
    'global-networks',
    '/global-networks/{globalNetworkId}/transit-gateway-connect-peer-associations/{transitGatewayConnectPeerArn}',
    'DELETE',
  ] as const
}

export function useDeleteGlobalNetworksGlobalNetworkIdTransitGatewayConnectPeerAssociationsTransitGatewayConnectPeerArn<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client)['global-networks']
          >['transit-gateway-connect-peer-associations']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['global-networks']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['global-networks']>['transit-gateway-connect-peer-associations']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client)['global-networks']
              >['transit-gateway-connect-peer-associations']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<
              (typeof client)['global-networks']
            >['transit-gateway-connect-peer-associations']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              (typeof client)['global-networks']
            >['transit-gateway-connect-peer-associations']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getDeleteGlobalNetworksGlobalNetworkIdTransitGatewayConnectPeerAssociationsTransitGatewayConnectPeerArnKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client)['global-networks']
              >['transit-gateway-connect-peer-associations']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<
              (typeof client)['global-networks']
            >['transit-gateway-connect-peer-associations']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              (typeof client)['global-networks']
            >['transit-gateway-connect-peer-associations']
          >['delete']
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
              ReturnType<
                ReturnType<
                  (typeof client)['global-networks']
                >['transit-gateway-connect-peer-associations']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  (typeof client)['global-networks']
                >['transit-gateway-connect-peer-associations']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['global-networks'](params)
          ['transit-gateway-connect-peer-associations'](params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCoreNetworksCoreNetworkIdCoreNetworkChangeSetsPolicyVersionIdExecuteKey() {
  return [
    'core-networks',
    '/core-networks/{coreNetworkId}/core-network-change-sets/{policyVersionId}/execute',
    'POST',
  ] as const
}

export function usePostCoreNetworksCoreNetworkIdCoreNetworkChangeSetsPolicyVersionIdExecute<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['core-networks']>['core-network-change-sets']
        >['execute']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['core-networks']>[0],
  params2: Parameters<ReturnType<(typeof client)['core-networks']>['core-network-change-sets']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['core-networks']>['core-network-change-sets']
            >['execute']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['core-networks']>['core-network-change-sets']
          >['execute']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['core-networks']>['core-network-change-sets']
          >['execute']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostCoreNetworksCoreNetworkIdCoreNetworkChangeSetsPolicyVersionIdExecuteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['core-networks']>['core-network-change-sets']
            >['execute']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['core-networks']>['core-network-change-sets']
          >['execute']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['core-networks']>['core-network-change-sets']
          >['execute']['post']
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
              ReturnType<
                ReturnType<(typeof client)['core-networks']>['core-network-change-sets']
              >['execute']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client)['core-networks']>['core-network-change-sets']
              >['execute']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['core-networks'](params)
          ['core-network-change-sets'](params2)
          .execute.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetConnectAttachmentsAttachmentIdKey(
  params: Parameters<(typeof client)['connect-attachments']>[0],
) {
  return ['connect-attachments', '/connect-attachments/{attachmentId}', params] as const
}

export function useGetConnectAttachmentsAttachmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['connect-attachments']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['connect-attachments']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['connect-attachments']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['connect-attachments']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConnectAttachmentsAttachmentIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['connect-attachments']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['connect-attachments'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetConnectAttachmentsAttachmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['connect-attachments']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['connect-attachments']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['connect-attachments']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['connect-attachments']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConnectAttachmentsAttachmentIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['connect-attachments']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['connect-attachments'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCoreNetworksCoreNetworkIdCoreNetworkChangeEventsPolicyVersionIdKey(
  params: Parameters<(typeof client)['core-networks']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['core-networks']>['core-network-change-events']
  >[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['core-networks']>['core-network-change-events']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'core-networks',
    '/core-networks/{coreNetworkId}/core-network-change-events/{policyVersionId}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetCoreNetworksCoreNetworkIdCoreNetworkChangeEventsPolicyVersionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['core-networks']>['core-network-change-events']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['core-networks']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['core-networks']>['core-network-change-events']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['core-networks']>['core-network-change-events']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['core-networks']>['core-network-change-events']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCoreNetworksCoreNetworkIdCoreNetworkChangeEventsPolicyVersionIdKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['core-networks']>['core-network-change-events']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['core-networks'](params)
          ['core-network-change-events'](params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCoreNetworksCoreNetworkIdCoreNetworkChangeEventsPolicyVersionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['core-networks']>['core-network-change-events']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['core-networks']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['core-networks']>['core-network-change-events']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['core-networks']>['core-network-change-events']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['core-networks']>['core-network-change-events']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCoreNetworksCoreNetworkIdCoreNetworkChangeEventsPolicyVersionIdKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['core-networks']>['core-network-change-events']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['core-networks'](params)
          ['core-network-change-events'](params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCoreNetworksCoreNetworkIdCoreNetworkChangeSetsPolicyVersionIdKey(
  params: Parameters<(typeof client)['core-networks']>[0],
  params2: Parameters<ReturnType<(typeof client)['core-networks']>['core-network-change-sets']>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['core-networks']>['core-network-change-sets']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'core-networks',
    '/core-networks/{coreNetworkId}/core-network-change-sets/{policyVersionId}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetCoreNetworksCoreNetworkIdCoreNetworkChangeSetsPolicyVersionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['core-networks']>['core-network-change-sets']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['core-networks']>[0],
  params2: Parameters<ReturnType<(typeof client)['core-networks']>['core-network-change-sets']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['core-networks']>['core-network-change-sets']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['core-networks']>['core-network-change-sets']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCoreNetworksCoreNetworkIdCoreNetworkChangeSetsPolicyVersionIdKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['core-networks']>['core-network-change-sets']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['core-networks'](params)
          ['core-network-change-sets'](params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCoreNetworksCoreNetworkIdCoreNetworkChangeSetsPolicyVersionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['core-networks']>['core-network-change-sets']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['core-networks']>[0],
  params2: Parameters<ReturnType<(typeof client)['core-networks']>['core-network-change-sets']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['core-networks']>['core-network-change-sets']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['core-networks']>['core-network-change-sets']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCoreNetworksCoreNetworkIdCoreNetworkChangeSetsPolicyVersionIdKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['core-networks']>['core-network-change-sets']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['core-networks'](params)
          ['core-network-change-sets'](params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCoreNetworksCoreNetworkIdCoreNetworkPolicyKey(
  params: Parameters<(typeof client)['core-networks']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['core-networks']>['core-network-policy']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'core-networks',
    '/core-networks/{coreNetworkId}/core-network-policy',
    params,
    keyArgs,
  ] as const
}

export function useGetCoreNetworksCoreNetworkIdCoreNetworkPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['core-networks']>['core-network-policy']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['core-networks']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['core-networks']>['core-network-policy']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['core-networks']>['core-network-policy']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCoreNetworksCoreNetworkIdCoreNetworkPolicyKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['core-networks']>['core-network-policy']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['core-networks'](params)['core-network-policy'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCoreNetworksCoreNetworkIdCoreNetworkPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['core-networks']>['core-network-policy']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['core-networks']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['core-networks']>['core-network-policy']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['core-networks']>['core-network-policy']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCoreNetworksCoreNetworkIdCoreNetworkPolicyKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['core-networks']>['core-network-policy']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['core-networks'](params)['core-network-policy'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCoreNetworksCoreNetworkIdCoreNetworkPolicyKey() {
  return ['core-networks', '/core-networks/{coreNetworkId}/core-network-policy', 'POST'] as const
}

export function usePostCoreNetworksCoreNetworkIdCoreNetworkPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['core-networks']>['core-network-policy']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['core-networks']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['core-networks']>['core-network-policy']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['core-networks']>['core-network-policy']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['core-networks']>['core-network-policy']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCoreNetworksCoreNetworkIdCoreNetworkPolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['core-networks']>['core-network-policy']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['core-networks']>['core-network-policy']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['core-networks']>['core-network-policy']['post']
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
              ReturnType<(typeof client)['core-networks']>['core-network-policy']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['core-networks']>['core-network-policy']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['core-networks'](params)['core-network-policy'].post(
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

export function getGetGlobalNetworksGlobalNetworkIdNetworkResourceCountKey(
  params: Parameters<(typeof client)['global-networks']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['global-networks']>['network-resource-count']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'global-networks',
    '/global-networks/{globalNetworkId}/network-resource-count',
    params,
    keyArgs,
  ] as const
}

export function useGetGlobalNetworksGlobalNetworkIdNetworkResourceCount<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['global-networks']>['network-resource-count']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['global-networks']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['global-networks']>['network-resource-count']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['global-networks']>['network-resource-count']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGlobalNetworksGlobalNetworkIdNetworkResourceCountKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['global-networks']>['network-resource-count']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['global-networks'](params)['network-resource-count'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGlobalNetworksGlobalNetworkIdNetworkResourceCount<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['global-networks']>['network-resource-count']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['global-networks']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['global-networks']>['network-resource-count']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['global-networks']>['network-resource-count']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGlobalNetworksGlobalNetworkIdNetworkResourceCountKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['global-networks']>['network-resource-count']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['global-networks'](params)['network-resource-count'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGlobalNetworksGlobalNetworkIdNetworkResourceRelationshipsKey(
  params: Parameters<(typeof client)['global-networks']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['global-networks']>['network-resource-relationships']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'global-networks',
    '/global-networks/{globalNetworkId}/network-resource-relationships',
    params,
    keyArgs,
  ] as const
}

export function useGetGlobalNetworksGlobalNetworkIdNetworkResourceRelationships<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['global-networks']>['network-resource-relationships']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['global-networks']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['global-networks']>['network-resource-relationships']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['global-networks']>['network-resource-relationships']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGlobalNetworksGlobalNetworkIdNetworkResourceRelationshipsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['global-networks']>['network-resource-relationships']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['global-networks'](params)['network-resource-relationships'].get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGlobalNetworksGlobalNetworkIdNetworkResourceRelationships<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['global-networks']>['network-resource-relationships']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['global-networks']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['global-networks']>['network-resource-relationships']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['global-networks']>['network-resource-relationships']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGlobalNetworksGlobalNetworkIdNetworkResourceRelationshipsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['global-networks']>['network-resource-relationships']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['global-networks'](params)['network-resource-relationships'].get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGlobalNetworksGlobalNetworkIdNetworkResourcesKey(
  params: Parameters<(typeof client)['global-networks']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['global-networks']>['network-resources']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'global-networks',
    '/global-networks/{globalNetworkId}/network-resources',
    params,
    keyArgs,
  ] as const
}

export function useGetGlobalNetworksGlobalNetworkIdNetworkResources<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['global-networks']>['network-resources']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['global-networks']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['global-networks']>['network-resources']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['global-networks']>['network-resources']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGlobalNetworksGlobalNetworkIdNetworkResourcesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['global-networks']>['network-resources']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['global-networks'](params)['network-resources'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGlobalNetworksGlobalNetworkIdNetworkResources<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['global-networks']>['network-resources']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['global-networks']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['global-networks']>['network-resources']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['global-networks']>['network-resources']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGlobalNetworksGlobalNetworkIdNetworkResourcesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['global-networks']>['network-resources']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['global-networks'](params)['network-resources'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostGlobalNetworksGlobalNetworkIdNetworkRoutesKey() {
  return ['global-networks', '/global-networks/{globalNetworkId}/network-routes', 'POST'] as const
}

export function usePostGlobalNetworksGlobalNetworkIdNetworkRoutes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['global-networks']>['network-routes']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['global-networks']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['global-networks']>['network-routes']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['global-networks']>['network-routes']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['global-networks']>['network-routes']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGlobalNetworksGlobalNetworkIdNetworkRoutesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['global-networks']>['network-routes']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['global-networks']>['network-routes']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['global-networks']>['network-routes']['post']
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
              ReturnType<(typeof client)['global-networks']>['network-routes']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['global-networks']>['network-routes']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['global-networks'](params)['network-routes'].post(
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

export function getGetGlobalNetworksGlobalNetworkIdNetworkTelemetryKey(
  params: Parameters<(typeof client)['global-networks']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['global-networks']>['network-telemetry']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'global-networks',
    '/global-networks/{globalNetworkId}/network-telemetry',
    params,
    keyArgs,
  ] as const
}

export function useGetGlobalNetworksGlobalNetworkIdNetworkTelemetry<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['global-networks']>['network-telemetry']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['global-networks']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['global-networks']>['network-telemetry']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['global-networks']>['network-telemetry']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGlobalNetworksGlobalNetworkIdNetworkTelemetryKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['global-networks']>['network-telemetry']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['global-networks'](params)['network-telemetry'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGlobalNetworksGlobalNetworkIdNetworkTelemetry<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['global-networks']>['network-telemetry']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['global-networks']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['global-networks']>['network-telemetry']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['global-networks']>['network-telemetry']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGlobalNetworksGlobalNetworkIdNetworkTelemetryKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['global-networks']>['network-telemetry']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['global-networks'](params)['network-telemetry'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGlobalNetworksGlobalNetworkIdRouteAnalysesRouteAnalysisIdKey(
  params: Parameters<(typeof client)['global-networks']>[0],
  params2: Parameters<ReturnType<(typeof client)['global-networks']>['route-analyses']>[0],
) {
  return [
    'global-networks',
    '/global-networks/{globalNetworkId}/route-analyses/{routeAnalysisId}',
    params,
    params2,
  ] as const
}

export function useGetGlobalNetworksGlobalNetworkIdRouteAnalysesRouteAnalysisId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['global-networks']>['route-analyses']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['global-networks']>[0],
  params2: Parameters<ReturnType<(typeof client)['global-networks']>['route-analyses']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['global-networks']>['route-analyses']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['global-networks']>['route-analyses']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGlobalNetworksGlobalNetworkIdRouteAnalysesRouteAnalysisIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['global-networks']>['route-analyses']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['global-networks'](params)
          ['route-analyses'](params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGlobalNetworksGlobalNetworkIdRouteAnalysesRouteAnalysisId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['global-networks']>['route-analyses']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['global-networks']>[0],
  params2: Parameters<ReturnType<(typeof client)['global-networks']>['route-analyses']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['global-networks']>['route-analyses']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['global-networks']>['route-analyses']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGlobalNetworksGlobalNetworkIdRouteAnalysesRouteAnalysisIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['global-networks']>['route-analyses']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['global-networks'](params)
          ['route-analyses'](params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSiteToSiteVpnAttachmentsAttachmentIdKey(
  params: Parameters<(typeof client)['site-to-site-vpn-attachments']>[0],
) {
  return [
    'site-to-site-vpn-attachments',
    '/site-to-site-vpn-attachments/{attachmentId}',
    params,
  ] as const
}

export function useGetSiteToSiteVpnAttachmentsAttachmentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['site-to-site-vpn-attachments']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['site-to-site-vpn-attachments']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['site-to-site-vpn-attachments']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['site-to-site-vpn-attachments']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSiteToSiteVpnAttachmentsAttachmentIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['site-to-site-vpn-attachments']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['site-to-site-vpn-attachments'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSiteToSiteVpnAttachmentsAttachmentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['site-to-site-vpn-attachments']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['site-to-site-vpn-attachments']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['site-to-site-vpn-attachments']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['site-to-site-vpn-attachments']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSiteToSiteVpnAttachmentsAttachmentIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['site-to-site-vpn-attachments']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['site-to-site-vpn-attachments'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTransitGatewayPeeringsPeeringIdKey(
  params: Parameters<(typeof client)['transit-gateway-peerings']>[0],
) {
  return ['transit-gateway-peerings', '/transit-gateway-peerings/{peeringId}', params] as const
}

export function useGetTransitGatewayPeeringsPeeringId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['transit-gateway-peerings']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['transit-gateway-peerings']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['transit-gateway-peerings']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['transit-gateway-peerings']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTransitGatewayPeeringsPeeringIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['transit-gateway-peerings']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['transit-gateway-peerings'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTransitGatewayPeeringsPeeringId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['transit-gateway-peerings']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['transit-gateway-peerings']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['transit-gateway-peerings']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['transit-gateway-peerings']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTransitGatewayPeeringsPeeringIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['transit-gateway-peerings']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['transit-gateway-peerings'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGlobalNetworksGlobalNetworkIdTransitGatewayRegistrationsKey(
  params: Parameters<(typeof client)['global-networks']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['global-networks']>['transit-gateway-registrations']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'global-networks',
    '/global-networks/{globalNetworkId}/transit-gateway-registrations',
    params,
    keyArgs,
  ] as const
}

export function useGetGlobalNetworksGlobalNetworkIdTransitGatewayRegistrations<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['global-networks']>['transit-gateway-registrations']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['global-networks']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['global-networks']>['transit-gateway-registrations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['global-networks']>['transit-gateway-registrations']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGlobalNetworksGlobalNetworkIdTransitGatewayRegistrationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['global-networks']>['transit-gateway-registrations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['global-networks'](params)['transit-gateway-registrations'].get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGlobalNetworksGlobalNetworkIdTransitGatewayRegistrations<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['global-networks']>['transit-gateway-registrations']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['global-networks']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['global-networks']>['transit-gateway-registrations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['global-networks']>['transit-gateway-registrations']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGlobalNetworksGlobalNetworkIdTransitGatewayRegistrationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['global-networks']>['transit-gateway-registrations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['global-networks'](params)['transit-gateway-registrations'].get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostGlobalNetworksGlobalNetworkIdTransitGatewayRegistrationsKey() {
  return [
    'global-networks',
    '/global-networks/{globalNetworkId}/transit-gateway-registrations',
    'POST',
  ] as const
}

export function usePostGlobalNetworksGlobalNetworkIdTransitGatewayRegistrations<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['global-networks']>['transit-gateway-registrations']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['global-networks']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['global-networks']>['transit-gateway-registrations']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['global-networks']>['transit-gateway-registrations']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['global-networks']>['transit-gateway-registrations']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGlobalNetworksGlobalNetworkIdTransitGatewayRegistrationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['global-networks']>['transit-gateway-registrations']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['global-networks']>['transit-gateway-registrations']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['global-networks']>['transit-gateway-registrations']['post']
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
              ReturnType<
                (typeof client)['global-networks']
              >['transit-gateway-registrations']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client)['global-networks']
              >['transit-gateway-registrations']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['global-networks'](params)[
          'transit-gateway-registrations'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTransitGatewayRouteTableAttachmentsAttachmentIdKey(
  params: Parameters<(typeof client)['transit-gateway-route-table-attachments']>[0],
) {
  return [
    'transit-gateway-route-table-attachments',
    '/transit-gateway-route-table-attachments/{attachmentId}',
    params,
  ] as const
}

export function useGetTransitGatewayRouteTableAttachmentsAttachmentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['transit-gateway-route-table-attachments']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['transit-gateway-route-table-attachments']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['transit-gateway-route-table-attachments']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['transit-gateway-route-table-attachments']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTransitGatewayRouteTableAttachmentsAttachmentIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['transit-gateway-route-table-attachments']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['transit-gateway-route-table-attachments'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTransitGatewayRouteTableAttachmentsAttachmentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['transit-gateway-route-table-attachments']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['transit-gateway-route-table-attachments']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['transit-gateway-route-table-attachments']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['transit-gateway-route-table-attachments']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTransitGatewayRouteTableAttachmentsAttachmentIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['transit-gateway-route-table-attachments']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['transit-gateway-route-table-attachments'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetVpcAttachmentsAttachmentIdKey(
  params: Parameters<(typeof client)['vpc-attachments']>[0],
) {
  return ['vpc-attachments', '/vpc-attachments/{attachmentId}', params] as const
}

export function useGetVpcAttachmentsAttachmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['vpc-attachments']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['vpc-attachments']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['vpc-attachments']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['vpc-attachments']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVpcAttachmentsAttachmentIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['vpc-attachments']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['vpc-attachments'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetVpcAttachmentsAttachmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['vpc-attachments']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['vpc-attachments']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['vpc-attachments']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['vpc-attachments']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVpcAttachmentsAttachmentIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['vpc-attachments']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['vpc-attachments'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchVpcAttachmentsAttachmentIdKey() {
  return ['vpc-attachments', '/vpc-attachments/{attachmentId}', 'PATCH'] as const
}

export function usePatchVpcAttachmentsAttachmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['vpc-attachments']>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['vpc-attachments']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['vpc-attachments']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['vpc-attachments']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client)['vpc-attachments']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchVpcAttachmentsAttachmentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['vpc-attachments']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['vpc-attachments']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client)['vpc-attachments']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['vpc-attachments']>['patch']>[0]
            options?: Parameters<ReturnType<(typeof client)['vpc-attachments']>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client['vpc-attachments'](params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAttachmentsKey(options?: Parameters<typeof client.attachments.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['attachments', '/attachments', keyArgs] as const
}

export function useGetAttachments<
  TError = Exclude<Awaited<ReturnType<typeof client.attachments.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.attachments.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.attachments.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAttachmentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.attachments.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.attachments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAttachments<
  TError = Exclude<Awaited<ReturnType<typeof client.attachments.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.attachments.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.attachments.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAttachmentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.attachments.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.attachments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCoreNetworksCoreNetworkIdCoreNetworkPolicyVersionsKey(
  params: Parameters<(typeof client)['core-networks']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['core-networks']>['core-network-policy-versions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'core-networks',
    '/core-networks/{coreNetworkId}/core-network-policy-versions',
    params,
    keyArgs,
  ] as const
}

export function useGetCoreNetworksCoreNetworkIdCoreNetworkPolicyVersions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['core-networks']>['core-network-policy-versions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['core-networks']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['core-networks']>['core-network-policy-versions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['core-networks']>['core-network-policy-versions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCoreNetworksCoreNetworkIdCoreNetworkPolicyVersionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['core-networks']>['core-network-policy-versions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['core-networks'](params)['core-network-policy-versions'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCoreNetworksCoreNetworkIdCoreNetworkPolicyVersions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['core-networks']>['core-network-policy-versions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['core-networks']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['core-networks']>['core-network-policy-versions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['core-networks']>['core-network-policy-versions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCoreNetworksCoreNetworkIdCoreNetworkPolicyVersionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['core-networks']>['core-network-policy-versions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['core-networks'](params)['core-network-policy-versions'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOrganizationsServiceAccessKey(
  options?: Parameters<(typeof client.organizations)['service-access']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['organizations', '/organizations/service-access', keyArgs] as const
}

export function useGetOrganizationsServiceAccess<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.organizations)['service-access']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.organizations)['service-access']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.organizations)['service-access']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsServiceAccessKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.organizations)['service-access']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organizations['service-access'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganizationsServiceAccess<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.organizations)['service-access']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.organizations)['service-access']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.organizations)['service-access']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsServiceAccessKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.organizations)['service-access']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organizations['service-access'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOrganizationsServiceAccessKey() {
  return ['organizations', '/organizations/service-access', 'POST'] as const
}

export function usePostOrganizationsServiceAccess<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.organizations)['service-access']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.organizations)['service-access']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.organizations)['service-access']['post']>[0]
      options?: Parameters<(typeof client.organizations)['service-access']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrganizationsServiceAccessKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.organizations)['service-access']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.organizations)['service-access']['post']>[0]
        options?: Parameters<(typeof client.organizations)['service-access']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.organizations)['service-access']['post']>[0]
            options?: Parameters<(typeof client.organizations)['service-access']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.organizations['service-access'].post(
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

export function getGetPeeringsKey(options?: Parameters<typeof client.peerings.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['peerings', '/peerings', keyArgs] as const
}

export function useGetPeerings<
  TError = Exclude<Awaited<ReturnType<typeof client.peerings.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.peerings.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.peerings.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPeeringsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.peerings.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.peerings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPeerings<
  TError = Exclude<Awaited<ReturnType<typeof client.peerings.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.peerings.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.peerings.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPeeringsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.peerings.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.peerings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTagsResourceArnKey(params: Parameters<typeof client.tags>[0]) {
  return ['tags', '/tags/{resourceArn}', params] as const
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
  return ['tags', '/tags/{resourceArn}', 'POST'] as const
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

export function getPostAttachmentsAttachmentIdRejectKey() {
  return ['attachments', '/attachments/{attachmentId}/reject', 'POST'] as const
}

export function usePostAttachmentsAttachmentIdReject<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.attachments>['reject']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.attachments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.attachments>['reject']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.attachments>['reject']['post']>[0]
        options?: Parameters<ReturnType<typeof client.attachments>['reject']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAttachmentsAttachmentIdRejectKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.attachments>['reject']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.attachments>['reject']['post']>[0]
        options?: Parameters<ReturnType<typeof client.attachments>['reject']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.attachments>['reject']['post']>[0]
            options?: Parameters<ReturnType<typeof client.attachments>['reject']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.attachments(params).reject.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCoreNetworksCoreNetworkIdCoreNetworkPolicyVersionsPolicyVersionIdRestoreKey() {
  return [
    'core-networks',
    '/core-networks/{coreNetworkId}/core-network-policy-versions/{policyVersionId}/restore',
    'POST',
  ] as const
}

export function usePostCoreNetworksCoreNetworkIdCoreNetworkPolicyVersionsPolicyVersionIdRestore<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['core-networks']>['core-network-policy-versions']
        >['restore']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['core-networks']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['core-networks']>['core-network-policy-versions']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['core-networks']>['core-network-policy-versions']
            >['restore']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['core-networks']>['core-network-policy-versions']
          >['restore']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['core-networks']>['core-network-policy-versions']
          >['restore']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostCoreNetworksCoreNetworkIdCoreNetworkPolicyVersionsPolicyVersionIdRestoreKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['core-networks']>['core-network-policy-versions']
            >['restore']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['core-networks']>['core-network-policy-versions']
          >['restore']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['core-networks']>['core-network-policy-versions']
          >['restore']['post']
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
              ReturnType<
                ReturnType<(typeof client)['core-networks']>['core-network-policy-versions']
              >['restore']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client)['core-networks']>['core-network-policy-versions']
              >['restore']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['core-networks'](params)
          ['core-network-policy-versions'](params2)
          .restore.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGlobalNetworksGlobalNetworkIdRouteAnalysesKey() {
  return ['global-networks', '/global-networks/{globalNetworkId}/route-analyses', 'POST'] as const
}

export function usePostGlobalNetworksGlobalNetworkIdRouteAnalyses<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['global-networks']>['route-analyses']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['global-networks']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['global-networks']>['route-analyses']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['global-networks']>['route-analyses']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['global-networks']>['route-analyses']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGlobalNetworksGlobalNetworkIdRouteAnalysesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['global-networks']>['route-analyses']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['global-networks']>['route-analyses']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['global-networks']>['route-analyses']['post']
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
              ReturnType<(typeof client)['global-networks']>['route-analyses']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['global-networks']>['route-analyses']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['global-networks'](params)['route-analyses'].post(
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

export function getPatchGlobalNetworksGlobalNetworkIdNetworkResourcesResourceArnMetadataKey() {
  return [
    'global-networks',
    '/global-networks/{globalNetworkId}/network-resources/{resourceArn}/metadata',
    'PATCH',
  ] as const
}

export function usePatchGlobalNetworksGlobalNetworkIdNetworkResourcesResourceArnMetadata<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['global-networks']>['network-resources']
        >['metadata']['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['global-networks']>[0],
  params2: Parameters<ReturnType<(typeof client)['global-networks']>['network-resources']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['global-networks']>['network-resources']
            >['metadata']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client)['global-networks']>['network-resources']
          >['metadata']['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['global-networks']>['network-resources']
          >['metadata']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPatchGlobalNetworksGlobalNetworkIdNetworkResourcesResourceArnMetadataKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['global-networks']>['network-resources']
            >['metadata']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client)['global-networks']>['network-resources']
          >['metadata']['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['global-networks']>['network-resources']
          >['metadata']['patch']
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
              ReturnType<
                ReturnType<(typeof client)['global-networks']>['network-resources']
              >['metadata']['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client)['global-networks']>['network-resources']
              >['metadata']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['global-networks'](params)
          ['network-resources'](params2)
          .metadata.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
