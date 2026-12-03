import { injectQuery, injectMutation, queryOptions, mutationOptions } from '@tanstack/angular-query'
import type { CreateQueryOptions, CreateMutationOptions } from '@tanstack/angular-query'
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

export function getPostAttachmentsAttachmentIdAcceptMutationKey() {
  return ['attachments', '/attachments/{attachmentId}/accept', 'POST'] as const
}

export function getPostAttachmentsAttachmentIdAcceptMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.attachments>['accept']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.attachments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.attachments>['accept']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.attachments>['accept']['post']>[0]
      options?: Parameters<ReturnType<typeof client.attachments>['accept']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAttachmentsAttachmentIdAcceptMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.attachments(params).accept.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAttachmentsAttachmentIdAccept<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.attachments>['accept']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.attachments>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.attachments>['accept']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.attachments>['accept']['post']>[0]
          options?: Parameters<ReturnType<typeof client.attachments>['accept']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAttachmentsAttachmentIdAcceptMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getGlobalNetworksGlobalNetworkIdConnectPeerAssociationsQueryKey(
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

export function getGlobalNetworksGlobalNetworkIdConnectPeerAssociationsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['global-networks']>['connect-peer-associations']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['global-networks']>['connect-peer-associations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['global-networks']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['global-networks']>['connect-peer-associations']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['global-networks']>['connect-peer-associations']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGlobalNetworksGlobalNetworkIdConnectPeerAssociationsQueryKey>
  >({
    queryKey: getGlobalNetworksGlobalNetworkIdConnectPeerAssociationsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['global-networks'](params)[
        'connect-peer-associations'
      ].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectGlobalNetworksGlobalNetworkIdConnectPeerAssociations<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['global-networks']>['connect-peer-associations']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['global-networks']>['connect-peer-associations']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['global-networks']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['global-networks']>['connect-peer-associations']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGlobalNetworksGlobalNetworkIdConnectPeerAssociationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['global-networks']>['connect-peer-associations']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGlobalNetworksGlobalNetworkIdConnectPeerAssociationsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPostGlobalNetworksGlobalNetworkIdConnectPeerAssociationsMutationKey() {
  return [
    'global-networks',
    '/global-networks/{globalNetworkId}/connect-peer-associations',
    'POST',
  ] as const
}

export function getPostGlobalNetworksGlobalNetworkIdConnectPeerAssociationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['global-networks']>['connect-peer-associations']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['global-networks']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['global-networks']>['connect-peer-associations']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['global-networks']>['connect-peer-associations']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['global-networks']>['connect-peer-associations']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGlobalNetworksGlobalNetworkIdConnectPeerAssociationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['global-networks'](params)[
        'connect-peer-associations'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostGlobalNetworksGlobalNetworkIdConnectPeerAssociations<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['global-networks']>['connect-peer-associations']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['global-networks']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['global-networks']>['connect-peer-associations']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client)['global-networks']>['connect-peer-associations']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['global-networks']>['connect-peer-associations']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostGlobalNetworksGlobalNetworkIdConnectPeerAssociationsMutationOptions<
        TError,
        TOnMutateResult
      >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getGlobalNetworksGlobalNetworkIdCustomerGatewayAssociationsQueryKey(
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

export function getGlobalNetworksGlobalNetworkIdCustomerGatewayAssociationsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['global-networks']>['customer-gateway-associations']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<(typeof client)['global-networks']>['customer-gateway-associations']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['global-networks']>['customer-gateway-associations']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGlobalNetworksGlobalNetworkIdCustomerGatewayAssociationsQueryKey>
  >({
    queryKey: getGlobalNetworksGlobalNetworkIdCustomerGatewayAssociationsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['global-networks'](params)[
        'customer-gateway-associations'
      ].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectGlobalNetworksGlobalNetworkIdCustomerGatewayAssociations<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['global-networks']>['customer-gateway-associations']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['global-networks']>['customer-gateway-associations']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['global-networks']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['global-networks']>['customer-gateway-associations']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGlobalNetworksGlobalNetworkIdCustomerGatewayAssociationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['global-networks']>['customer-gateway-associations']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGlobalNetworksGlobalNetworkIdCustomerGatewayAssociationsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPostGlobalNetworksGlobalNetworkIdCustomerGatewayAssociationsMutationKey() {
  return [
    'global-networks',
    '/global-networks/{globalNetworkId}/customer-gateway-associations',
    'POST',
  ] as const
}

export function getPostGlobalNetworksGlobalNetworkIdCustomerGatewayAssociationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['global-networks']>['customer-gateway-associations']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['global-networks']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['global-networks']>['customer-gateway-associations']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['global-networks']>['customer-gateway-associations']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['global-networks']>['customer-gateway-associations']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGlobalNetworksGlobalNetworkIdCustomerGatewayAssociationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['global-networks'](params)[
        'customer-gateway-associations'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostGlobalNetworksGlobalNetworkIdCustomerGatewayAssociations<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['global-networks']>['customer-gateway-associations']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['global-networks']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client)['global-networks']
              >['customer-gateway-associations']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client)['global-networks']>['customer-gateway-associations']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['global-networks']>['customer-gateway-associations']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostGlobalNetworksGlobalNetworkIdCustomerGatewayAssociationsMutationOptions<
        TError,
        TOnMutateResult
      >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getGlobalNetworksGlobalNetworkIdLinkAssociationsQueryKey(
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

export function getGlobalNetworksGlobalNetworkIdLinkAssociationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['global-networks']>['link-associations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['global-networks']>['link-associations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['global-networks']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['global-networks']>['link-associations']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['global-networks']>['link-associations']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGlobalNetworksGlobalNetworkIdLinkAssociationsQueryKey>
  >({
    queryKey: getGlobalNetworksGlobalNetworkIdLinkAssociationsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['global-networks'](params)['link-associations'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectGlobalNetworksGlobalNetworkIdLinkAssociations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['global-networks']>['link-associations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['global-networks']>['link-associations']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['global-networks']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['global-networks']>['link-associations']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGlobalNetworksGlobalNetworkIdLinkAssociationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['global-networks']>['link-associations']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGlobalNetworksGlobalNetworkIdLinkAssociationsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPostGlobalNetworksGlobalNetworkIdLinkAssociationsMutationKey() {
  return [
    'global-networks',
    '/global-networks/{globalNetworkId}/link-associations',
    'POST',
  ] as const
}

export function getPostGlobalNetworksGlobalNetworkIdLinkAssociationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['global-networks']>['link-associations']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['global-networks']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['global-networks']>['link-associations']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['global-networks']>['link-associations']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['global-networks']>['link-associations']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGlobalNetworksGlobalNetworkIdLinkAssociationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['global-networks'](params)['link-associations'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function injectPostGlobalNetworksGlobalNetworkIdLinkAssociations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['global-networks']>['link-associations']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['global-networks']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['global-networks']>['link-associations']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client)['global-networks']>['link-associations']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['global-networks']>['link-associations']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostGlobalNetworksGlobalNetworkIdLinkAssociationsMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getGlobalNetworksGlobalNetworkIdTransitGatewayConnectPeerAssociationsQueryKey(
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

export function getGlobalNetworksGlobalNetworkIdTransitGatewayConnectPeerAssociationsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['global-networks']
        >['transit-gateway-connect-peer-associations']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<
      (typeof client)['global-networks']
    >['transit-gateway-connect-peer-associations']['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<typeof getGlobalNetworksGlobalNetworkIdTransitGatewayConnectPeerAssociationsQueryKey>
  >({
    queryKey: getGlobalNetworksGlobalNetworkIdTransitGatewayConnectPeerAssociationsQueryKey(
      params,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['global-networks'](params)[
        'transit-gateway-connect-peer-associations'
      ].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectGlobalNetworksGlobalNetworkIdTransitGatewayConnectPeerAssociations<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['global-networks']
        >['transit-gateway-connect-peer-associations']['get']
      >
    >,
    { error: null }
  >['data'],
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
  params: () => Parameters<(typeof client)['global-networks']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
        TError,
        TData,
        ReturnType<
          typeof getGlobalNetworksGlobalNetworkIdTransitGatewayConnectPeerAssociationsQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client)['global-networks']
      >['transit-gateway-connect-peer-associations']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGlobalNetworksGlobalNetworkIdTransitGatewayConnectPeerAssociationsQueryOptions<
        TData,
        TError
      >(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostGlobalNetworksGlobalNetworkIdTransitGatewayConnectPeerAssociationsMutationKey() {
  return [
    'global-networks',
    '/global-networks/{globalNetworkId}/transit-gateway-connect-peer-associations',
    'POST',
  ] as const
}

export function getPostGlobalNetworksGlobalNetworkIdTransitGatewayConnectPeerAssociationsMutationOptions<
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
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['global-networks']>[0]) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostGlobalNetworksGlobalNetworkIdTransitGatewayConnectPeerAssociationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['global-networks'](params)[
        'transit-gateway-connect-peer-associations'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostGlobalNetworksGlobalNetworkIdTransitGatewayConnectPeerAssociations<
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
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['global-networks']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostGlobalNetworksGlobalNetworkIdTransitGatewayConnectPeerAssociationsMutationOptions<
        TError,
        TOnMutateResult
      >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostConnectAttachmentsMutationKey() {
  return ['connect-attachments', '/connect-attachments', 'POST'] as const
}

export function getPostConnectAttachmentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['connect-attachments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['connect-attachments']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['connect-attachments']['post']>[0]
      options?: Parameters<(typeof client)['connect-attachments']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConnectAttachmentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['connect-attachments'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostConnectAttachments<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['connect-attachments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['connect-attachments']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['connect-attachments']['post']>[0]
          options?: Parameters<(typeof client)['connect-attachments']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostConnectAttachmentsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getConnectPeersQueryKey(
  options?: Parameters<(typeof client)['connect-peers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['connect-peers', '/connect-peers', keyArgs] as const
}

export function getConnectPeersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['connect-peers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['connect-peers']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['connect-peers']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['connect-peers']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getConnectPeersQueryKey>
  >({
    queryKey: getConnectPeersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['connect-peers'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectConnectPeers<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['connect-peers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['connect-peers']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['connect-peers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConnectPeersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['connect-peers']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getConnectPeersQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostConnectPeersMutationKey() {
  return ['connect-peers', '/connect-peers', 'POST'] as const
}

export function getPostConnectPeersMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['connect-peers']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['connect-peers']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['connect-peers']['post']>[0]
      options?: Parameters<(typeof client)['connect-peers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConnectPeersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['connect-peers'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostConnectPeers<
  TError = Exclude<Awaited<ReturnType<(typeof client)['connect-peers']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['connect-peers']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['connect-peers']['post']>[0]
          options?: Parameters<(typeof client)['connect-peers']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostConnectPeersMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getGlobalNetworksGlobalNetworkIdConnectionsQueryKey(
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

export function getGlobalNetworksGlobalNetworkIdConnectionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['global-networks']>['connections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['global-networks']>['connections']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['global-networks']>[0],
  options?: Parameters<ReturnType<(typeof client)['global-networks']>['connections']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['global-networks']>['connections']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGlobalNetworksGlobalNetworkIdConnectionsQueryKey>
  >({
    queryKey: getGlobalNetworksGlobalNetworkIdConnectionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['global-networks'](params).connections.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectGlobalNetworksGlobalNetworkIdConnections<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['global-networks']>['connections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['global-networks']>['connections']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['global-networks']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['global-networks']>['connections']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGlobalNetworksGlobalNetworkIdConnectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['global-networks']>['connections']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGlobalNetworksGlobalNetworkIdConnectionsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPostGlobalNetworksGlobalNetworkIdConnectionsMutationKey() {
  return ['global-networks', '/global-networks/{globalNetworkId}/connections', 'POST'] as const
}

export function getPostGlobalNetworksGlobalNetworkIdConnectionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['global-networks']>['connections']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['global-networks']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['global-networks']>['connections']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['global-networks']>['connections']['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['global-networks']>['connections']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGlobalNetworksGlobalNetworkIdConnectionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['global-networks'](params).connections.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function injectPostGlobalNetworksGlobalNetworkIdConnections<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['global-networks']>['connections']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['global-networks']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['global-networks']>['connections']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['global-networks']>['connections']['post']>[0]
          options?: Parameters<
            ReturnType<(typeof client)['global-networks']>['connections']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostGlobalNetworksGlobalNetworkIdConnectionsMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getCoreNetworksQueryKey(
  options?: Parameters<(typeof client)['core-networks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['core-networks', '/core-networks', keyArgs] as const
}

export function getCoreNetworksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['core-networks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['core-networks']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['core-networks']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['core-networks']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCoreNetworksQueryKey>
  >({
    queryKey: getCoreNetworksQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['core-networks'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectCoreNetworks<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['core-networks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['core-networks']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['core-networks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCoreNetworksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['core-networks']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCoreNetworksQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostCoreNetworksMutationKey() {
  return ['core-networks', '/core-networks', 'POST'] as const
}

export function getPostCoreNetworksMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['core-networks']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['core-networks']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['core-networks']['post']>[0]
      options?: Parameters<(typeof client)['core-networks']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCoreNetworksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['core-networks'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostCoreNetworks<
  TError = Exclude<Awaited<ReturnType<(typeof client)['core-networks']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['core-networks']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['core-networks']['post']>[0]
          options?: Parameters<(typeof client)['core-networks']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCoreNetworksMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getGlobalNetworksGlobalNetworkIdDevicesQueryKey(
  params: Parameters<(typeof client)['global-networks']>[0],
  options?: Parameters<ReturnType<(typeof client)['global-networks']>['devices']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['global-networks', '/global-networks/{globalNetworkId}/devices', params, keyArgs] as const
}

export function getGlobalNetworksGlobalNetworkIdDevicesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['global-networks']>['devices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['global-networks']>['devices']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['global-networks']>[0],
  options?: Parameters<ReturnType<(typeof client)['global-networks']>['devices']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['global-networks']>['devices']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGlobalNetworksGlobalNetworkIdDevicesQueryKey>
  >({
    queryKey: getGlobalNetworksGlobalNetworkIdDevicesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['global-networks'](params).devices.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectGlobalNetworksGlobalNetworkIdDevices<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['global-networks']>['devices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['global-networks']>['devices']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['global-networks']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['global-networks']>['devices']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGlobalNetworksGlobalNetworkIdDevicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['global-networks']>['devices']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGlobalNetworksGlobalNetworkIdDevicesQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPostGlobalNetworksGlobalNetworkIdDevicesMutationKey() {
  return ['global-networks', '/global-networks/{globalNetworkId}/devices', 'POST'] as const
}

export function getPostGlobalNetworksGlobalNetworkIdDevicesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['global-networks']>['devices']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['global-networks']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['global-networks']>['devices']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['global-networks']>['devices']['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['global-networks']>['devices']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGlobalNetworksGlobalNetworkIdDevicesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['global-networks'](params).devices.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostGlobalNetworksGlobalNetworkIdDevices<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['global-networks']>['devices']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['global-networks']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['global-networks']>['devices']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['global-networks']>['devices']['post']>[0]
          options?: Parameters<ReturnType<(typeof client)['global-networks']>['devices']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostGlobalNetworksGlobalNetworkIdDevicesMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getGlobalNetworksQueryKey(
  options?: Parameters<(typeof client)['global-networks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['global-networks', '/global-networks', keyArgs] as const
}

export function getGlobalNetworksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['global-networks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['global-networks']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['global-networks']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['global-networks']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGlobalNetworksQueryKey>
  >({
    queryKey: getGlobalNetworksQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['global-networks'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectGlobalNetworks<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['global-networks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['global-networks']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['global-networks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGlobalNetworksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['global-networks']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getGlobalNetworksQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostGlobalNetworksMutationKey() {
  return ['global-networks', '/global-networks', 'POST'] as const
}

export function getPostGlobalNetworksMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['global-networks']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['global-networks']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['global-networks']['post']>[0]
      options?: Parameters<(typeof client)['global-networks']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGlobalNetworksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['global-networks'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostGlobalNetworks<
  TError = Exclude<Awaited<ReturnType<(typeof client)['global-networks']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['global-networks']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['global-networks']['post']>[0]
          options?: Parameters<(typeof client)['global-networks']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostGlobalNetworksMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getGlobalNetworksGlobalNetworkIdLinksQueryKey(
  params: Parameters<(typeof client)['global-networks']>[0],
  options?: Parameters<ReturnType<(typeof client)['global-networks']>['links']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['global-networks', '/global-networks/{globalNetworkId}/links', params, keyArgs] as const
}

export function getGlobalNetworksGlobalNetworkIdLinksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['global-networks']>['links']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['global-networks']>['links']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['global-networks']>[0],
  options?: Parameters<ReturnType<(typeof client)['global-networks']>['links']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['global-networks']>['links']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGlobalNetworksGlobalNetworkIdLinksQueryKey>
  >({
    queryKey: getGlobalNetworksGlobalNetworkIdLinksQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['global-networks'](params).links.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectGlobalNetworksGlobalNetworkIdLinks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['global-networks']>['links']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['global-networks']>['links']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['global-networks']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['global-networks']>['links']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGlobalNetworksGlobalNetworkIdLinksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['global-networks']>['links']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGlobalNetworksGlobalNetworkIdLinksQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostGlobalNetworksGlobalNetworkIdLinksMutationKey() {
  return ['global-networks', '/global-networks/{globalNetworkId}/links', 'POST'] as const
}

export function getPostGlobalNetworksGlobalNetworkIdLinksMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['global-networks']>['links']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['global-networks']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['global-networks']>['links']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['global-networks']>['links']['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['global-networks']>['links']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGlobalNetworksGlobalNetworkIdLinksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['global-networks'](params).links.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostGlobalNetworksGlobalNetworkIdLinks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['global-networks']>['links']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['global-networks']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['global-networks']>['links']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['global-networks']>['links']['post']>[0]
          options?: Parameters<ReturnType<(typeof client)['global-networks']>['links']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostGlobalNetworksGlobalNetworkIdLinksMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getGlobalNetworksGlobalNetworkIdSitesQueryKey(
  params: Parameters<(typeof client)['global-networks']>[0],
  options?: Parameters<ReturnType<(typeof client)['global-networks']>['sites']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['global-networks', '/global-networks/{globalNetworkId}/sites', params, keyArgs] as const
}

export function getGlobalNetworksGlobalNetworkIdSitesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['global-networks']>['sites']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['global-networks']>['sites']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['global-networks']>[0],
  options?: Parameters<ReturnType<(typeof client)['global-networks']>['sites']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['global-networks']>['sites']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGlobalNetworksGlobalNetworkIdSitesQueryKey>
  >({
    queryKey: getGlobalNetworksGlobalNetworkIdSitesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['global-networks'](params).sites.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectGlobalNetworksGlobalNetworkIdSites<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['global-networks']>['sites']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['global-networks']>['sites']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['global-networks']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['global-networks']>['sites']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGlobalNetworksGlobalNetworkIdSitesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['global-networks']>['sites']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGlobalNetworksGlobalNetworkIdSitesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostGlobalNetworksGlobalNetworkIdSitesMutationKey() {
  return ['global-networks', '/global-networks/{globalNetworkId}/sites', 'POST'] as const
}

export function getPostGlobalNetworksGlobalNetworkIdSitesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['global-networks']>['sites']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['global-networks']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['global-networks']>['sites']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['global-networks']>['sites']['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['global-networks']>['sites']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGlobalNetworksGlobalNetworkIdSitesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['global-networks'](params).sites.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostGlobalNetworksGlobalNetworkIdSites<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['global-networks']>['sites']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['global-networks']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['global-networks']>['sites']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['global-networks']>['sites']['post']>[0]
          options?: Parameters<ReturnType<(typeof client)['global-networks']>['sites']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostGlobalNetworksGlobalNetworkIdSitesMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostSiteToSiteVpnAttachmentsMutationKey() {
  return ['site-to-site-vpn-attachments', '/site-to-site-vpn-attachments', 'POST'] as const
}

export function getPostSiteToSiteVpnAttachmentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['site-to-site-vpn-attachments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['site-to-site-vpn-attachments']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['site-to-site-vpn-attachments']['post']>[0]
      options?: Parameters<(typeof client)['site-to-site-vpn-attachments']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSiteToSiteVpnAttachmentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['site-to-site-vpn-attachments'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostSiteToSiteVpnAttachments<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['site-to-site-vpn-attachments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['site-to-site-vpn-attachments']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['site-to-site-vpn-attachments']['post']>[0]
          options?: Parameters<(typeof client)['site-to-site-vpn-attachments']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSiteToSiteVpnAttachmentsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostTransitGatewayPeeringsMutationKey() {
  return ['transit-gateway-peerings', '/transit-gateway-peerings', 'POST'] as const
}

export function getPostTransitGatewayPeeringsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['transit-gateway-peerings']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['transit-gateway-peerings']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['transit-gateway-peerings']['post']>[0]
      options?: Parameters<(typeof client)['transit-gateway-peerings']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTransitGatewayPeeringsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['transit-gateway-peerings'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostTransitGatewayPeerings<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['transit-gateway-peerings']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['transit-gateway-peerings']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['transit-gateway-peerings']['post']>[0]
          options?: Parameters<(typeof client)['transit-gateway-peerings']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostTransitGatewayPeeringsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostTransitGatewayRouteTableAttachmentsMutationKey() {
  return [
    'transit-gateway-route-table-attachments',
    '/transit-gateway-route-table-attachments',
    'POST',
  ] as const
}

export function getPostTransitGatewayRouteTableAttachmentsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['transit-gateway-route-table-attachments']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['transit-gateway-route-table-attachments']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['transit-gateway-route-table-attachments']['post']>[0]
      options?: Parameters<(typeof client)['transit-gateway-route-table-attachments']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTransitGatewayRouteTableAttachmentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['transit-gateway-route-table-attachments'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function injectPostTransitGatewayRouteTableAttachments<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['transit-gateway-route-table-attachments']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['transit-gateway-route-table-attachments']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['transit-gateway-route-table-attachments']['post']>[0]
          options?: Parameters<
            (typeof client)['transit-gateway-route-table-attachments']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostTransitGatewayRouteTableAttachmentsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostVpcAttachmentsMutationKey() {
  return ['vpc-attachments', '/vpc-attachments', 'POST'] as const
}

export function getPostVpcAttachmentsMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['vpc-attachments']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['vpc-attachments']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['vpc-attachments']['post']>[0]
      options?: Parameters<(typeof client)['vpc-attachments']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVpcAttachmentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['vpc-attachments'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostVpcAttachments<
  TError = Exclude<Awaited<ReturnType<(typeof client)['vpc-attachments']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['vpc-attachments']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['vpc-attachments']['post']>[0]
          options?: Parameters<(typeof client)['vpc-attachments']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostVpcAttachmentsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteAttachmentsAttachmentIdMutationKey() {
  return ['attachments', '/attachments/{attachmentId}', 'DELETE'] as const
}

export function getDeleteAttachmentsAttachmentIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.attachments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.attachments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.attachments>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.attachments>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.attachments>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAttachmentsAttachmentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.attachments(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteAttachmentsAttachmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.attachments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.attachments>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.attachments>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.attachments>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.attachments>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAttachmentsAttachmentIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getConnectPeersConnectPeerIdQueryKey(
  params: Parameters<(typeof client)['connect-peers']>[0],
) {
  return ['connect-peers', '/connect-peers/{connectPeerId}', params] as const
}

export function getConnectPeersConnectPeerIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['connect-peers']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['connect-peers']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['connect-peers']>[0],
  options?: Parameters<ReturnType<(typeof client)['connect-peers']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['connect-peers']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConnectPeersConnectPeerIdQueryKey>
  >({
    queryKey: getConnectPeersConnectPeerIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['connect-peers'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectConnectPeersConnectPeerId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['connect-peers']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['connect-peers']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['connect-peers']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['connect-peers']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConnectPeersConnectPeerIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['connect-peers']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getConnectPeersConnectPeerIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getDeleteConnectPeersConnectPeerIdMutationKey() {
  return ['connect-peers', '/connect-peers/{connectPeerId}', 'DELETE'] as const
}

export function getDeleteConnectPeersConnectPeerIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['connect-peers']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['connect-peers']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['connect-peers']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['connect-peers']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['connect-peers']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteConnectPeersConnectPeerIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['connect-peers'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteConnectPeersConnectPeerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['connect-peers']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['connect-peers']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['connect-peers']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['connect-peers']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client)['connect-peers']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteConnectPeersConnectPeerIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteGlobalNetworksGlobalNetworkIdConnectionsConnectionIdMutationKey() {
  return [
    'global-networks',
    '/global-networks/{globalNetworkId}/connections/{connectionId}',
    'DELETE',
  ] as const
}

export function getDeleteGlobalNetworksGlobalNetworkIdConnectionsConnectionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['global-networks']>['connections']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['global-networks']>[0],
  params2: Parameters<ReturnType<(typeof client)['global-networks']>['connections']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['global-networks']>['connections']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client)['global-networks']>['connections']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['global-networks']>['connections']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteGlobalNetworksGlobalNetworkIdConnectionsConnectionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['global-networks'](params)
        .connections(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteGlobalNetworksGlobalNetworkIdConnectionsConnectionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['global-networks']>['connections']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['global-networks']>[0],
  params2: () => Parameters<ReturnType<(typeof client)['global-networks']>['connections']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['global-networks']>['connections']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<(typeof client)['global-networks']>['connections']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client)['global-networks']>['connections']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getDeleteGlobalNetworksGlobalNetworkIdConnectionsConnectionIdMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPatchGlobalNetworksGlobalNetworkIdConnectionsConnectionIdMutationKey() {
  return [
    'global-networks',
    '/global-networks/{globalNetworkId}/connections/{connectionId}',
    'PATCH',
  ] as const
}

export function getPatchGlobalNetworksGlobalNetworkIdConnectionsConnectionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['global-networks']>['connections']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['global-networks']>[0],
  params2: Parameters<ReturnType<(typeof client)['global-networks']>['connections']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['global-networks']>['connections']>['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<(typeof client)['global-networks']>['connections']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['global-networks']>['connections']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchGlobalNetworksGlobalNetworkIdConnectionsConnectionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['global-networks'](params)
        .connections(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchGlobalNetworksGlobalNetworkIdConnectionsConnectionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['global-networks']>['connections']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['global-networks']>[0],
  params2: () => Parameters<ReturnType<(typeof client)['global-networks']>['connections']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['global-networks']>['connections']>['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<(typeof client)['global-networks']>['connections']>['patch']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client)['global-networks']>['connections']>['patch']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPatchGlobalNetworksGlobalNetworkIdConnectionsConnectionIdMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getCoreNetworksCoreNetworkIdQueryKey(
  params: Parameters<(typeof client)['core-networks']>[0],
) {
  return ['core-networks', '/core-networks/{coreNetworkId}', params] as const
}

export function getCoreNetworksCoreNetworkIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['core-networks']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['core-networks']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['core-networks']>[0],
  options?: Parameters<ReturnType<(typeof client)['core-networks']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['core-networks']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCoreNetworksCoreNetworkIdQueryKey>
  >({
    queryKey: getCoreNetworksCoreNetworkIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['core-networks'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectCoreNetworksCoreNetworkId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['core-networks']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['core-networks']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['core-networks']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['core-networks']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCoreNetworksCoreNetworkIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['core-networks']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCoreNetworksCoreNetworkIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getDeleteCoreNetworksCoreNetworkIdMutationKey() {
  return ['core-networks', '/core-networks/{coreNetworkId}', 'DELETE'] as const
}

export function getDeleteCoreNetworksCoreNetworkIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['core-networks']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['core-networks']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['core-networks']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['core-networks']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['core-networks']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCoreNetworksCoreNetworkIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['core-networks'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteCoreNetworksCoreNetworkId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['core-networks']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['core-networks']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['core-networks']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['core-networks']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client)['core-networks']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteCoreNetworksCoreNetworkIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPatchCoreNetworksCoreNetworkIdMutationKey() {
  return ['core-networks', '/core-networks/{coreNetworkId}', 'PATCH'] as const
}

export function getPatchCoreNetworksCoreNetworkIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['core-networks']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['core-networks']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['core-networks']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['core-networks']>['patch']>[0]
      options?: Parameters<ReturnType<(typeof client)['core-networks']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchCoreNetworksCoreNetworkIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['core-networks'](params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchCoreNetworksCoreNetworkId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['core-networks']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['core-networks']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['core-networks']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['core-networks']>['patch']>[0]
          options?: Parameters<ReturnType<(typeof client)['core-networks']>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchCoreNetworksCoreNetworkIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteCoreNetworksCoreNetworkIdCoreNetworkPolicyVersionsPolicyVersionIdMutationKey() {
  return [
    'core-networks',
    '/core-networks/{coreNetworkId}/core-network-policy-versions/{policyVersionId}',
    'DELETE',
  ] as const
}

export function getDeleteCoreNetworksCoreNetworkIdCoreNetworkPolicyVersionsPolicyVersionIdMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['core-networks']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['core-networks']>['core-network-policy-versions']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteCoreNetworksCoreNetworkIdCoreNetworkPolicyVersionsPolicyVersionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['core-networks'](params)
        ['core-network-policy-versions'](params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteCoreNetworksCoreNetworkIdCoreNetworkPolicyVersionsPolicyVersionId<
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
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['core-networks']>[0],
  params2: () => Parameters<
    ReturnType<(typeof client)['core-networks']>['core-network-policy-versions']
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getDeleteCoreNetworksCoreNetworkIdCoreNetworkPolicyVersionsPolicyVersionIdMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteGlobalNetworksGlobalNetworkIdDevicesDeviceIdMutationKey() {
  return [
    'global-networks',
    '/global-networks/{globalNetworkId}/devices/{deviceId}',
    'DELETE',
  ] as const
}

export function getDeleteGlobalNetworksGlobalNetworkIdDevicesDeviceIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['global-networks']>['devices']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['global-networks']>[0],
  params2: Parameters<ReturnType<(typeof client)['global-networks']>['devices']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client)['global-networks']>['devices']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client)['global-networks']>['devices']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['global-networks']>['devices']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteGlobalNetworksGlobalNetworkIdDevicesDeviceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['global-networks'](params)
        .devices(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteGlobalNetworksGlobalNetworkIdDevicesDeviceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['global-networks']>['devices']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['global-networks']>[0],
  params2: () => Parameters<ReturnType<(typeof client)['global-networks']>['devices']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['global-networks']>['devices']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<(typeof client)['global-networks']>['devices']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client)['global-networks']>['devices']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteGlobalNetworksGlobalNetworkIdDevicesDeviceIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPatchGlobalNetworksGlobalNetworkIdDevicesDeviceIdMutationKey() {
  return [
    'global-networks',
    '/global-networks/{globalNetworkId}/devices/{deviceId}',
    'PATCH',
  ] as const
}

export function getPatchGlobalNetworksGlobalNetworkIdDevicesDeviceIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['global-networks']>['devices']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['global-networks']>[0],
  params2: Parameters<ReturnType<(typeof client)['global-networks']>['devices']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client)['global-networks']>['devices']>['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<(typeof client)['global-networks']>['devices']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['global-networks']>['devices']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchGlobalNetworksGlobalNetworkIdDevicesDeviceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['global-networks'](params)
        .devices(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchGlobalNetworksGlobalNetworkIdDevicesDeviceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['global-networks']>['devices']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['global-networks']>[0],
  params2: () => Parameters<ReturnType<(typeof client)['global-networks']>['devices']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['global-networks']>['devices']>['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<(typeof client)['global-networks']>['devices']>['patch']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client)['global-networks']>['devices']>['patch']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchGlobalNetworksGlobalNetworkIdDevicesDeviceIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteGlobalNetworksGlobalNetworkIdMutationKey() {
  return ['global-networks', '/global-networks/{globalNetworkId}', 'DELETE'] as const
}

export function getDeleteGlobalNetworksGlobalNetworkIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['global-networks']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['global-networks']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['global-networks']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['global-networks']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['global-networks']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteGlobalNetworksGlobalNetworkIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['global-networks'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteGlobalNetworksGlobalNetworkId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['global-networks']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['global-networks']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['global-networks']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['global-networks']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client)['global-networks']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteGlobalNetworksGlobalNetworkIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPatchGlobalNetworksGlobalNetworkIdMutationKey() {
  return ['global-networks', '/global-networks/{globalNetworkId}', 'PATCH'] as const
}

export function getPatchGlobalNetworksGlobalNetworkIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['global-networks']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['global-networks']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['global-networks']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['global-networks']>['patch']>[0]
      options?: Parameters<ReturnType<(typeof client)['global-networks']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchGlobalNetworksGlobalNetworkIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['global-networks'](params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchGlobalNetworksGlobalNetworkId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['global-networks']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['global-networks']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['global-networks']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['global-networks']>['patch']>[0]
          options?: Parameters<ReturnType<(typeof client)['global-networks']>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchGlobalNetworksGlobalNetworkIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteGlobalNetworksGlobalNetworkIdLinksLinkIdMutationKey() {
  return ['global-networks', '/global-networks/{globalNetworkId}/links/{linkId}', 'DELETE'] as const
}

export function getDeleteGlobalNetworksGlobalNetworkIdLinksLinkIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['global-networks']>['links']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['global-networks']>[0],
  params2: Parameters<ReturnType<(typeof client)['global-networks']>['links']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client)['global-networks']>['links']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client)['global-networks']>['links']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['global-networks']>['links']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteGlobalNetworksGlobalNetworkIdLinksLinkIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['global-networks'](params)
        .links(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteGlobalNetworksGlobalNetworkIdLinksLinkId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['global-networks']>['links']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['global-networks']>[0],
  params2: () => Parameters<ReturnType<(typeof client)['global-networks']>['links']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['global-networks']>['links']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<(typeof client)['global-networks']>['links']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client)['global-networks']>['links']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteGlobalNetworksGlobalNetworkIdLinksLinkIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPatchGlobalNetworksGlobalNetworkIdLinksLinkIdMutationKey() {
  return ['global-networks', '/global-networks/{globalNetworkId}/links/{linkId}', 'PATCH'] as const
}

export function getPatchGlobalNetworksGlobalNetworkIdLinksLinkIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['global-networks']>['links']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['global-networks']>[0],
  params2: Parameters<ReturnType<(typeof client)['global-networks']>['links']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client)['global-networks']>['links']>['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<(typeof client)['global-networks']>['links']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['global-networks']>['links']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchGlobalNetworksGlobalNetworkIdLinksLinkIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['global-networks'](params)
        .links(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchGlobalNetworksGlobalNetworkIdLinksLinkId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['global-networks']>['links']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['global-networks']>[0],
  params2: () => Parameters<ReturnType<(typeof client)['global-networks']>['links']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<(typeof client)['global-networks']>['links']>['patch']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<(typeof client)['global-networks']>['links']>['patch']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client)['global-networks']>['links']>['patch']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchGlobalNetworksGlobalNetworkIdLinksLinkIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeletePeeringsPeeringIdMutationKey() {
  return ['peerings', '/peerings/{peeringId}', 'DELETE'] as const
}

export function getDeletePeeringsPeeringIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.peerings>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.peerings>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.peerings>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.peerings>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.peerings>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePeeringsPeeringIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.peerings(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeletePeeringsPeeringId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.peerings>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.peerings>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.peerings>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.peerings>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.peerings>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeletePeeringsPeeringIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getResourcePolicyResourceArnQueryKey(
  params: Parameters<(typeof client)['resource-policy']>[0],
) {
  return ['resource-policy', '/resource-policy/{resourceArn}', params] as const
}

export function getResourcePolicyResourceArnQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['resource-policy']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['resource-policy']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['resource-policy']>[0],
  options?: Parameters<ReturnType<(typeof client)['resource-policy']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['resource-policy']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getResourcePolicyResourceArnQueryKey>
  >({
    queryKey: getResourcePolicyResourceArnQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['resource-policy'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectResourcePolicyResourceArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['resource-policy']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['resource-policy']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['resource-policy']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['resource-policy']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getResourcePolicyResourceArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['resource-policy']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getResourcePolicyResourceArnQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostResourcePolicyResourceArnMutationKey() {
  return ['resource-policy', '/resource-policy/{resourceArn}', 'POST'] as const
}

export function getPostResourcePolicyResourceArnMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['resource-policy']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['resource-policy']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['resource-policy']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['resource-policy']>['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['resource-policy']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostResourcePolicyResourceArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['resource-policy'](params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostResourcePolicyResourceArn<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['resource-policy']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['resource-policy']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['resource-policy']>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['resource-policy']>['post']>[0]
          options?: Parameters<ReturnType<(typeof client)['resource-policy']>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostResourcePolicyResourceArnMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteResourcePolicyResourceArnMutationKey() {
  return ['resource-policy', '/resource-policy/{resourceArn}', 'DELETE'] as const
}

export function getDeleteResourcePolicyResourceArnMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['resource-policy']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['resource-policy']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['resource-policy']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['resource-policy']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['resource-policy']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteResourcePolicyResourceArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['resource-policy'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteResourcePolicyResourceArn<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['resource-policy']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['resource-policy']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['resource-policy']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['resource-policy']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client)['resource-policy']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteResourcePolicyResourceArnMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteGlobalNetworksGlobalNetworkIdSitesSiteIdMutationKey() {
  return ['global-networks', '/global-networks/{globalNetworkId}/sites/{siteId}', 'DELETE'] as const
}

export function getDeleteGlobalNetworksGlobalNetworkIdSitesSiteIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['global-networks']>['sites']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['global-networks']>[0],
  params2: Parameters<ReturnType<(typeof client)['global-networks']>['sites']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client)['global-networks']>['sites']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client)['global-networks']>['sites']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['global-networks']>['sites']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteGlobalNetworksGlobalNetworkIdSitesSiteIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['global-networks'](params)
        .sites(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteGlobalNetworksGlobalNetworkIdSitesSiteId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['global-networks']>['sites']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['global-networks']>[0],
  params2: () => Parameters<ReturnType<(typeof client)['global-networks']>['sites']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['global-networks']>['sites']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<(typeof client)['global-networks']>['sites']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client)['global-networks']>['sites']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteGlobalNetworksGlobalNetworkIdSitesSiteIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPatchGlobalNetworksGlobalNetworkIdSitesSiteIdMutationKey() {
  return ['global-networks', '/global-networks/{globalNetworkId}/sites/{siteId}', 'PATCH'] as const
}

export function getPatchGlobalNetworksGlobalNetworkIdSitesSiteIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['global-networks']>['sites']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['global-networks']>[0],
  params2: Parameters<ReturnType<(typeof client)['global-networks']>['sites']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client)['global-networks']>['sites']>['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<(typeof client)['global-networks']>['sites']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['global-networks']>['sites']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchGlobalNetworksGlobalNetworkIdSitesSiteIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['global-networks'](params)
        .sites(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchGlobalNetworksGlobalNetworkIdSitesSiteId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['global-networks']>['sites']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['global-networks']>[0],
  params2: () => Parameters<ReturnType<(typeof client)['global-networks']>['sites']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<(typeof client)['global-networks']>['sites']>['patch']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<(typeof client)['global-networks']>['sites']>['patch']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client)['global-networks']>['sites']>['patch']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchGlobalNetworksGlobalNetworkIdSitesSiteIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteGlobalNetworksGlobalNetworkIdTransitGatewayRegistrationsTransitGatewayArnMutationKey() {
  return [
    'global-networks',
    '/global-networks/{globalNetworkId}/transit-gateway-registrations/{transitGatewayArn}',
    'DELETE',
  ] as const
}

export function getDeleteGlobalNetworksGlobalNetworkIdTransitGatewayRegistrationsTransitGatewayArnMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['global-networks']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['global-networks']>['transit-gateway-registrations']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteGlobalNetworksGlobalNetworkIdTransitGatewayRegistrationsTransitGatewayArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['global-networks'](params)
        ['transit-gateway-registrations'](params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteGlobalNetworksGlobalNetworkIdTransitGatewayRegistrationsTransitGatewayArn<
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
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['global-networks']>[0],
  params2: () => Parameters<
    ReturnType<(typeof client)['global-networks']>['transit-gateway-registrations']
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getDeleteGlobalNetworksGlobalNetworkIdTransitGatewayRegistrationsTransitGatewayArnMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteGlobalNetworksGlobalNetworkIdConnectPeerAssociationsConnectPeerIdMutationKey() {
  return [
    'global-networks',
    '/global-networks/{globalNetworkId}/connect-peer-associations/{connectPeerId}',
    'DELETE',
  ] as const
}

export function getDeleteGlobalNetworksGlobalNetworkIdConnectPeerAssociationsConnectPeerIdMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['global-networks']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['global-networks']>['connect-peer-associations']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteGlobalNetworksGlobalNetworkIdConnectPeerAssociationsConnectPeerIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['global-networks'](params)
        ['connect-peer-associations'](params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteGlobalNetworksGlobalNetworkIdConnectPeerAssociationsConnectPeerId<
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
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['global-networks']>[0],
  params2: () => Parameters<
    ReturnType<(typeof client)['global-networks']>['connect-peer-associations']
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getDeleteGlobalNetworksGlobalNetworkIdConnectPeerAssociationsConnectPeerIdMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteGlobalNetworksGlobalNetworkIdCustomerGatewayAssociationsCustomerGatewayArnMutationKey() {
  return [
    'global-networks',
    '/global-networks/{globalNetworkId}/customer-gateway-associations/{customerGatewayArn}',
    'DELETE',
  ] as const
}

export function getDeleteGlobalNetworksGlobalNetworkIdCustomerGatewayAssociationsCustomerGatewayArnMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['global-networks']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['global-networks']>['customer-gateway-associations']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteGlobalNetworksGlobalNetworkIdCustomerGatewayAssociationsCustomerGatewayArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['global-networks'](params)
        ['customer-gateway-associations'](params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteGlobalNetworksGlobalNetworkIdCustomerGatewayAssociationsCustomerGatewayArn<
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
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['global-networks']>[0],
  params2: () => Parameters<
    ReturnType<(typeof client)['global-networks']>['customer-gateway-associations']
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getDeleteGlobalNetworksGlobalNetworkIdCustomerGatewayAssociationsCustomerGatewayArnMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteGlobalNetworksGlobalNetworkIdLinkAssociationsDeviceIdLinkIdMutationKey() {
  return [
    'global-networks',
    '/global-networks/{globalNetworkId}/link-associations#deviceId&linkId',
    'DELETE',
  ] as const
}

export function getDeleteGlobalNetworksGlobalNetworkIdLinkAssociationsDeviceIdLinkIdMutationOptions<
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
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['global-networks']>[0]) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteGlobalNetworksGlobalNetworkIdLinkAssociationsDeviceIdLinkIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['global-networks'](params)[
        'link-associations#deviceId&linkId'
      ].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteGlobalNetworksGlobalNetworkIdLinkAssociationsDeviceIdLinkId<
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
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['global-networks']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getDeleteGlobalNetworksGlobalNetworkIdLinkAssociationsDeviceIdLinkIdMutationOptions<
        TError,
        TOnMutateResult
      >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteGlobalNetworksGlobalNetworkIdTransitGatewayConnectPeerAssociationsTransitGatewayConnectPeerArnMutationKey() {
  return [
    'global-networks',
    '/global-networks/{globalNetworkId}/transit-gateway-connect-peer-associations/{transitGatewayConnectPeerArn}',
    'DELETE',
  ] as const
}

export function getDeleteGlobalNetworksGlobalNetworkIdTransitGatewayConnectPeerAssociationsTransitGatewayConnectPeerArnMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['global-networks']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['global-networks']>['transit-gateway-connect-peer-associations']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteGlobalNetworksGlobalNetworkIdTransitGatewayConnectPeerAssociationsTransitGatewayConnectPeerArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['global-networks'](params)
        ['transit-gateway-connect-peer-associations'](params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteGlobalNetworksGlobalNetworkIdTransitGatewayConnectPeerAssociationsTransitGatewayConnectPeerArn<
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
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['global-networks']>[0],
  params2: () => Parameters<
    ReturnType<(typeof client)['global-networks']>['transit-gateway-connect-peer-associations']
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getDeleteGlobalNetworksGlobalNetworkIdTransitGatewayConnectPeerAssociationsTransitGatewayConnectPeerArnMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostCoreNetworksCoreNetworkIdCoreNetworkChangeSetsPolicyVersionIdExecuteMutationKey() {
  return [
    'core-networks',
    '/core-networks/{coreNetworkId}/core-network-change-sets/{policyVersionId}/execute',
    'POST',
  ] as const
}

export function getPostCoreNetworksCoreNetworkIdCoreNetworkChangeSetsPolicyVersionIdExecuteMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['core-networks']>[0],
  params2: Parameters<ReturnType<(typeof client)['core-networks']>['core-network-change-sets']>[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostCoreNetworksCoreNetworkIdCoreNetworkChangeSetsPolicyVersionIdExecuteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['core-networks'](params)
        ['core-network-change-sets'](params2)
        .execute.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostCoreNetworksCoreNetworkIdCoreNetworkChangeSetsPolicyVersionIdExecute<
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
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['core-networks']>[0],
  params2: () => Parameters<
    ReturnType<(typeof client)['core-networks']>['core-network-change-sets']
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostCoreNetworksCoreNetworkIdCoreNetworkChangeSetsPolicyVersionIdExecuteMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getConnectAttachmentsAttachmentIdQueryKey(
  params: Parameters<(typeof client)['connect-attachments']>[0],
) {
  return ['connect-attachments', '/connect-attachments/{attachmentId}', params] as const
}

export function getConnectAttachmentsAttachmentIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['connect-attachments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['connect-attachments']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['connect-attachments']>[0],
  options?: Parameters<ReturnType<(typeof client)['connect-attachments']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['connect-attachments']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConnectAttachmentsAttachmentIdQueryKey>
  >({
    queryKey: getConnectAttachmentsAttachmentIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['connect-attachments'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectConnectAttachmentsAttachmentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['connect-attachments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['connect-attachments']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['connect-attachments']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['connect-attachments']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConnectAttachmentsAttachmentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['connect-attachments']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getConnectAttachmentsAttachmentIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getCoreNetworksCoreNetworkIdCoreNetworkChangeEventsPolicyVersionIdQueryKey(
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

export function getCoreNetworksCoreNetworkIdCoreNetworkChangeEventsPolicyVersionIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['core-networks']>['core-network-change-events']
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['core-networks']>['core-network-change-events']>['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<typeof getCoreNetworksCoreNetworkIdCoreNetworkChangeEventsPolicyVersionIdQueryKey>
  >({
    queryKey: getCoreNetworksCoreNetworkIdCoreNetworkChangeEventsPolicyVersionIdQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['core-networks'](params)
        ['core-network-change-events'](params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectCoreNetworksCoreNetworkIdCoreNetworkChangeEventsPolicyVersionId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['core-networks']>['core-network-change-events']
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
  params: () => Parameters<(typeof client)['core-networks']>[0],
  params2: () => Parameters<
    ReturnType<(typeof client)['core-networks']>['core-network-change-events']
  >[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
        TError,
        TData,
        ReturnType<
          typeof getCoreNetworksCoreNetworkIdCoreNetworkChangeEventsPolicyVersionIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['core-networks']>['core-network-change-events']>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCoreNetworksCoreNetworkIdCoreNetworkChangeEventsPolicyVersionIdQueryOptions<
        TData,
        TError
      >(params(), params2(), clientOptions),
      ...query,
    }
  })
}

export function getCoreNetworksCoreNetworkIdCoreNetworkChangeSetsPolicyVersionIdQueryKey(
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

export function getCoreNetworksCoreNetworkIdCoreNetworkChangeSetsPolicyVersionIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['core-networks']>['core-network-change-sets']>['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['core-networks']>['core-network-change-sets']>['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<typeof getCoreNetworksCoreNetworkIdCoreNetworkChangeSetsPolicyVersionIdQueryKey>
  >({
    queryKey: getCoreNetworksCoreNetworkIdCoreNetworkChangeSetsPolicyVersionIdQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['core-networks'](params)
        ['core-network-change-sets'](params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectCoreNetworksCoreNetworkIdCoreNetworkChangeSetsPolicyVersionId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['core-networks']>['core-network-change-sets']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['core-networks']>['core-network-change-sets']>['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['core-networks']>[0],
  params2: () => Parameters<
    ReturnType<(typeof client)['core-networks']>['core-network-change-sets']
  >[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getCoreNetworksCoreNetworkIdCoreNetworkChangeSetsPolicyVersionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['core-networks']>['core-network-change-sets']>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCoreNetworksCoreNetworkIdCoreNetworkChangeSetsPolicyVersionIdQueryOptions<
        TData,
        TError
      >(params(), params2(), clientOptions),
      ...query,
    }
  })
}

export function getCoreNetworksCoreNetworkIdCoreNetworkPolicyQueryKey(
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

export function getCoreNetworksCoreNetworkIdCoreNetworkPolicyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['core-networks']>['core-network-policy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['core-networks']>['core-network-policy']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['core-networks']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['core-networks']>['core-network-policy']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['core-networks']>['core-network-policy']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCoreNetworksCoreNetworkIdCoreNetworkPolicyQueryKey>
  >({
    queryKey: getCoreNetworksCoreNetworkIdCoreNetworkPolicyQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['core-networks'](params)['core-network-policy'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectCoreNetworksCoreNetworkIdCoreNetworkPolicy<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['core-networks']>['core-network-policy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['core-networks']>['core-network-policy']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['core-networks']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['core-networks']>['core-network-policy']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCoreNetworksCoreNetworkIdCoreNetworkPolicyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['core-networks']>['core-network-policy']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCoreNetworksCoreNetworkIdCoreNetworkPolicyQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPostCoreNetworksCoreNetworkIdCoreNetworkPolicyMutationKey() {
  return ['core-networks', '/core-networks/{coreNetworkId}/core-network-policy', 'POST'] as const
}

export function getPostCoreNetworksCoreNetworkIdCoreNetworkPolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['core-networks']>['core-network-policy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['core-networks']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['core-networks']>['core-network-policy']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['core-networks']>['core-network-policy']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['core-networks']>['core-network-policy']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCoreNetworksCoreNetworkIdCoreNetworkPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['core-networks'](params)['core-network-policy'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function injectPostCoreNetworksCoreNetworkIdCoreNetworkPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['core-networks']>['core-network-policy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['core-networks']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['core-networks']>['core-network-policy']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client)['core-networks']>['core-network-policy']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['core-networks']>['core-network-policy']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCoreNetworksCoreNetworkIdCoreNetworkPolicyMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getGlobalNetworksGlobalNetworkIdNetworkResourceCountQueryKey(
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

export function getGlobalNetworksGlobalNetworkIdNetworkResourceCountQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['global-networks']>['network-resource-count']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['global-networks']>['network-resource-count']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['global-networks']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['global-networks']>['network-resource-count']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['global-networks']>['network-resource-count']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGlobalNetworksGlobalNetworkIdNetworkResourceCountQueryKey>
  >({
    queryKey: getGlobalNetworksGlobalNetworkIdNetworkResourceCountQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['global-networks'](params)['network-resource-count'].get(
        { ...options, fetch: { ...options?.fetch, signal } },
      )
      if (error) throw error
      return data
    },
  })
}

export function injectGlobalNetworksGlobalNetworkIdNetworkResourceCount<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['global-networks']>['network-resource-count']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['global-networks']>['network-resource-count']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['global-networks']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['global-networks']>['network-resource-count']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGlobalNetworksGlobalNetworkIdNetworkResourceCountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['global-networks']>['network-resource-count']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGlobalNetworksGlobalNetworkIdNetworkResourceCountQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getGlobalNetworksGlobalNetworkIdNetworkResourceRelationshipsQueryKey(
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

export function getGlobalNetworksGlobalNetworkIdNetworkResourceRelationshipsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['global-networks']>['network-resource-relationships']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<(typeof client)['global-networks']>['network-resource-relationships']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['global-networks']>['network-resource-relationships']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGlobalNetworksGlobalNetworkIdNetworkResourceRelationshipsQueryKey>
  >({
    queryKey: getGlobalNetworksGlobalNetworkIdNetworkResourceRelationshipsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['global-networks'](params)[
        'network-resource-relationships'
      ].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectGlobalNetworksGlobalNetworkIdNetworkResourceRelationships<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['global-networks']>['network-resource-relationships']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['global-networks']>['network-resource-relationships']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['global-networks']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client)['global-networks']
              >['network-resource-relationships']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGlobalNetworksGlobalNetworkIdNetworkResourceRelationshipsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['global-networks']>['network-resource-relationships']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGlobalNetworksGlobalNetworkIdNetworkResourceRelationshipsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getGlobalNetworksGlobalNetworkIdNetworkResourcesQueryKey(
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

export function getGlobalNetworksGlobalNetworkIdNetworkResourcesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['global-networks']>['network-resources']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['global-networks']>['network-resources']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['global-networks']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['global-networks']>['network-resources']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['global-networks']>['network-resources']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGlobalNetworksGlobalNetworkIdNetworkResourcesQueryKey>
  >({
    queryKey: getGlobalNetworksGlobalNetworkIdNetworkResourcesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['global-networks'](params)['network-resources'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectGlobalNetworksGlobalNetworkIdNetworkResources<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['global-networks']>['network-resources']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['global-networks']>['network-resources']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['global-networks']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['global-networks']>['network-resources']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGlobalNetworksGlobalNetworkIdNetworkResourcesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['global-networks']>['network-resources']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGlobalNetworksGlobalNetworkIdNetworkResourcesQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPostGlobalNetworksGlobalNetworkIdNetworkRoutesMutationKey() {
  return ['global-networks', '/global-networks/{globalNetworkId}/network-routes', 'POST'] as const
}

export function getPostGlobalNetworksGlobalNetworkIdNetworkRoutesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['global-networks']>['network-routes']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['global-networks']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['global-networks']>['network-routes']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['global-networks']>['network-routes']['post']>[0]
      options?: Parameters<
        ReturnType<(typeof client)['global-networks']>['network-routes']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGlobalNetworksGlobalNetworkIdNetworkRoutesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['global-networks'](params)['network-routes'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function injectPostGlobalNetworksGlobalNetworkIdNetworkRoutes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['global-networks']>['network-routes']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['global-networks']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['global-networks']>['network-routes']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client)['global-networks']>['network-routes']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['global-networks']>['network-routes']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostGlobalNetworksGlobalNetworkIdNetworkRoutesMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getGlobalNetworksGlobalNetworkIdNetworkTelemetryQueryKey(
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

export function getGlobalNetworksGlobalNetworkIdNetworkTelemetryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['global-networks']>['network-telemetry']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['global-networks']>['network-telemetry']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['global-networks']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['global-networks']>['network-telemetry']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['global-networks']>['network-telemetry']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGlobalNetworksGlobalNetworkIdNetworkTelemetryQueryKey>
  >({
    queryKey: getGlobalNetworksGlobalNetworkIdNetworkTelemetryQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['global-networks'](params)['network-telemetry'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectGlobalNetworksGlobalNetworkIdNetworkTelemetry<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['global-networks']>['network-telemetry']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['global-networks']>['network-telemetry']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['global-networks']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['global-networks']>['network-telemetry']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGlobalNetworksGlobalNetworkIdNetworkTelemetryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['global-networks']>['network-telemetry']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGlobalNetworksGlobalNetworkIdNetworkTelemetryQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getGlobalNetworksGlobalNetworkIdRouteAnalysesRouteAnalysisIdQueryKey(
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

export function getGlobalNetworksGlobalNetworkIdRouteAnalysesRouteAnalysisIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['global-networks']>['route-analyses']>['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['global-networks']>['route-analyses']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['global-networks']>['route-analyses']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGlobalNetworksGlobalNetworkIdRouteAnalysesRouteAnalysisIdQueryKey>
  >({
    queryKey: getGlobalNetworksGlobalNetworkIdRouteAnalysesRouteAnalysisIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['global-networks'](params)
        ['route-analyses'](params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectGlobalNetworksGlobalNetworkIdRouteAnalysesRouteAnalysisId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['global-networks']>['route-analyses']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['global-networks']>['route-analyses']>['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['global-networks']>[0],
  params2: () => Parameters<ReturnType<(typeof client)['global-networks']>['route-analyses']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['global-networks']>['route-analyses']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGlobalNetworksGlobalNetworkIdRouteAnalysesRouteAnalysisIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['global-networks']>['route-analyses']>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGlobalNetworksGlobalNetworkIdRouteAnalysesRouteAnalysisIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getSiteToSiteVpnAttachmentsAttachmentIdQueryKey(
  params: Parameters<(typeof client)['site-to-site-vpn-attachments']>[0],
) {
  return [
    'site-to-site-vpn-attachments',
    '/site-to-site-vpn-attachments/{attachmentId}',
    params,
  ] as const
}

export function getSiteToSiteVpnAttachmentsAttachmentIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['site-to-site-vpn-attachments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['site-to-site-vpn-attachments']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['site-to-site-vpn-attachments']>[0],
  options?: Parameters<ReturnType<(typeof client)['site-to-site-vpn-attachments']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['site-to-site-vpn-attachments']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSiteToSiteVpnAttachmentsAttachmentIdQueryKey>
  >({
    queryKey: getSiteToSiteVpnAttachmentsAttachmentIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['site-to-site-vpn-attachments'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectSiteToSiteVpnAttachmentsAttachmentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['site-to-site-vpn-attachments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['site-to-site-vpn-attachments']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['site-to-site-vpn-attachments']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['site-to-site-vpn-attachments']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSiteToSiteVpnAttachmentsAttachmentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['site-to-site-vpn-attachments']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSiteToSiteVpnAttachmentsAttachmentIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getTransitGatewayPeeringsPeeringIdQueryKey(
  params: Parameters<(typeof client)['transit-gateway-peerings']>[0],
) {
  return ['transit-gateway-peerings', '/transit-gateway-peerings/{peeringId}', params] as const
}

export function getTransitGatewayPeeringsPeeringIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['transit-gateway-peerings']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['transit-gateway-peerings']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['transit-gateway-peerings']>[0],
  options?: Parameters<ReturnType<(typeof client)['transit-gateway-peerings']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['transit-gateway-peerings']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTransitGatewayPeeringsPeeringIdQueryKey>
  >({
    queryKey: getTransitGatewayPeeringsPeeringIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['transit-gateway-peerings'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectTransitGatewayPeeringsPeeringId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['transit-gateway-peerings']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['transit-gateway-peerings']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['transit-gateway-peerings']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['transit-gateway-peerings']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTransitGatewayPeeringsPeeringIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['transit-gateway-peerings']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getTransitGatewayPeeringsPeeringIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getGlobalNetworksGlobalNetworkIdTransitGatewayRegistrationsQueryKey(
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

export function getGlobalNetworksGlobalNetworkIdTransitGatewayRegistrationsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['global-networks']>['transit-gateway-registrations']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<(typeof client)['global-networks']>['transit-gateway-registrations']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['global-networks']>['transit-gateway-registrations']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGlobalNetworksGlobalNetworkIdTransitGatewayRegistrationsQueryKey>
  >({
    queryKey: getGlobalNetworksGlobalNetworkIdTransitGatewayRegistrationsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['global-networks'](params)[
        'transit-gateway-registrations'
      ].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectGlobalNetworksGlobalNetworkIdTransitGatewayRegistrations<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['global-networks']>['transit-gateway-registrations']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['global-networks']>['transit-gateway-registrations']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['global-networks']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['global-networks']>['transit-gateway-registrations']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGlobalNetworksGlobalNetworkIdTransitGatewayRegistrationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['global-networks']>['transit-gateway-registrations']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getGlobalNetworksGlobalNetworkIdTransitGatewayRegistrationsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPostGlobalNetworksGlobalNetworkIdTransitGatewayRegistrationsMutationKey() {
  return [
    'global-networks',
    '/global-networks/{globalNetworkId}/transit-gateway-registrations',
    'POST',
  ] as const
}

export function getPostGlobalNetworksGlobalNetworkIdTransitGatewayRegistrationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['global-networks']>['transit-gateway-registrations']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['global-networks']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['global-networks']>['transit-gateway-registrations']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['global-networks']>['transit-gateway-registrations']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['global-networks']>['transit-gateway-registrations']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGlobalNetworksGlobalNetworkIdTransitGatewayRegistrationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['global-networks'](params)[
        'transit-gateway-registrations'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostGlobalNetworksGlobalNetworkIdTransitGatewayRegistrations<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['global-networks']>['transit-gateway-registrations']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['global-networks']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client)['global-networks']
              >['transit-gateway-registrations']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client)['global-networks']>['transit-gateway-registrations']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['global-networks']>['transit-gateway-registrations']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostGlobalNetworksGlobalNetworkIdTransitGatewayRegistrationsMutationOptions<
        TError,
        TOnMutateResult
      >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getTransitGatewayRouteTableAttachmentsAttachmentIdQueryKey(
  params: Parameters<(typeof client)['transit-gateway-route-table-attachments']>[0],
) {
  return [
    'transit-gateway-route-table-attachments',
    '/transit-gateway-route-table-attachments/{attachmentId}',
    params,
  ] as const
}

export function getTransitGatewayRouteTableAttachmentsAttachmentIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['transit-gateway-route-table-attachments']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['transit-gateway-route-table-attachments']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['transit-gateway-route-table-attachments']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['transit-gateway-route-table-attachments']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['transit-gateway-route-table-attachments']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTransitGatewayRouteTableAttachmentsAttachmentIdQueryKey>
  >({
    queryKey: getTransitGatewayRouteTableAttachmentsAttachmentIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['transit-gateway-route-table-attachments'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectTransitGatewayRouteTableAttachmentsAttachmentId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['transit-gateway-route-table-attachments']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['transit-gateway-route-table-attachments']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['transit-gateway-route-table-attachments']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['transit-gateway-route-table-attachments']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTransitGatewayRouteTableAttachmentsAttachmentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['transit-gateway-route-table-attachments']>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getTransitGatewayRouteTableAttachmentsAttachmentIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getVpcAttachmentsAttachmentIdQueryKey(
  params: Parameters<(typeof client)['vpc-attachments']>[0],
) {
  return ['vpc-attachments', '/vpc-attachments/{attachmentId}', params] as const
}

export function getVpcAttachmentsAttachmentIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['vpc-attachments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['vpc-attachments']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['vpc-attachments']>[0],
  options?: Parameters<ReturnType<(typeof client)['vpc-attachments']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['vpc-attachments']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVpcAttachmentsAttachmentIdQueryKey>
  >({
    queryKey: getVpcAttachmentsAttachmentIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['vpc-attachments'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectVpcAttachmentsAttachmentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['vpc-attachments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['vpc-attachments']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['vpc-attachments']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['vpc-attachments']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVpcAttachmentsAttachmentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['vpc-attachments']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getVpcAttachmentsAttachmentIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPatchVpcAttachmentsAttachmentIdMutationKey() {
  return ['vpc-attachments', '/vpc-attachments/{attachmentId}', 'PATCH'] as const
}

export function getPatchVpcAttachmentsAttachmentIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['vpc-attachments']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['vpc-attachments']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['vpc-attachments']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['vpc-attachments']>['patch']>[0]
      options?: Parameters<ReturnType<(typeof client)['vpc-attachments']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchVpcAttachmentsAttachmentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['vpc-attachments'](params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchVpcAttachmentsAttachmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['vpc-attachments']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['vpc-attachments']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['vpc-attachments']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['vpc-attachments']>['patch']>[0]
          options?: Parameters<ReturnType<(typeof client)['vpc-attachments']>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchVpcAttachmentsAttachmentIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getAttachmentsQueryKey(options?: Parameters<typeof client.attachments.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['attachments', '/attachments', keyArgs] as const
}

export function getAttachmentsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.attachments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.attachments.get>>['error'], null>,
>(options?: Parameters<typeof client.attachments.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.attachments.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAttachmentsQueryKey>
  >({
    queryKey: getAttachmentsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.attachments.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectAttachments<
  TData = Extract<Awaited<ReturnType<typeof client.attachments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.attachments.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.attachments.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAttachmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.attachments.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAttachmentsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getCoreNetworksCoreNetworkIdCoreNetworkPolicyVersionsQueryKey(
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

export function getCoreNetworksCoreNetworkIdCoreNetworkPolicyVersionsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['core-networks']>['core-network-policy-versions']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<(typeof client)['core-networks']>['core-network-policy-versions']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['core-networks']>['core-network-policy-versions']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCoreNetworksCoreNetworkIdCoreNetworkPolicyVersionsQueryKey>
  >({
    queryKey: getCoreNetworksCoreNetworkIdCoreNetworkPolicyVersionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['core-networks'](params)[
        'core-network-policy-versions'
      ].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectCoreNetworksCoreNetworkIdCoreNetworkPolicyVersions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['core-networks']>['core-network-policy-versions']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['core-networks']>['core-network-policy-versions']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['core-networks']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['core-networks']>['core-network-policy-versions']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCoreNetworksCoreNetworkIdCoreNetworkPolicyVersionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['core-networks']>['core-network-policy-versions']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCoreNetworksCoreNetworkIdCoreNetworkPolicyVersionsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getOrganizationsServiceAccessQueryKey(
  options?: Parameters<(typeof client.organizations)['service-access']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['organizations', '/organizations/service-access', keyArgs] as const
}

export function getOrganizationsServiceAccessQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.organizations)['service-access']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.organizations)['service-access']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.organizations)['service-access']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.organizations)['service-access']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationsServiceAccessQueryKey>
  >({
    queryKey: getOrganizationsServiceAccessQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.organizations['service-access'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectOrganizationsServiceAccess<
  TData = Extract<
    Awaited<ReturnType<(typeof client.organizations)['service-access']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.organizations)['service-access']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.organizations)['service-access']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationsServiceAccessQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.organizations)['service-access']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getOrganizationsServiceAccessQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostOrganizationsServiceAccessMutationKey() {
  return ['organizations', '/organizations/service-access', 'POST'] as const
}

export function getPostOrganizationsServiceAccessMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.organizations)['service-access']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.organizations)['service-access']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.organizations)['service-access']['post']>[0]
      options?: Parameters<(typeof client.organizations)['service-access']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganizationsServiceAccessMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organizations['service-access'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostOrganizationsServiceAccess<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.organizations)['service-access']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.organizations)['service-access']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.organizations)['service-access']['post']>[0]
          options?: Parameters<(typeof client.organizations)['service-access']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostOrganizationsServiceAccessMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPeeringsQueryKey(options?: Parameters<typeof client.peerings.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['peerings', '/peerings', keyArgs] as const
}

export function getPeeringsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.peerings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.peerings.get>>['error'], null>,
>(options?: Parameters<typeof client.peerings.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.peerings.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPeeringsQueryKey>
  >({
    queryKey: getPeeringsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.peerings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectPeerings<
  TData = Extract<Awaited<ReturnType<typeof client.peerings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.peerings.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.peerings.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPeeringsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.peerings.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPeeringsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getTagsResourceArnQueryKey(params: Parameters<typeof client.tags>[0]) {
  return ['tags', '/tags/{resourceArn}', params] as const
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

export function injectTagsResourceArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.tags>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagsResourceArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTagsResourceArnQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getPostTagsResourceArnMutationKey() {
  return ['tags', '/tags/{resourceArn}', 'POST'] as const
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

export function injectPostTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.tags>[0],
  options?: () => {
    mutation?: Omit<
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
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostTagsResourceArnMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostAttachmentsAttachmentIdRejectMutationKey() {
  return ['attachments', '/attachments/{attachmentId}/reject', 'POST'] as const
}

export function getPostAttachmentsAttachmentIdRejectMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.attachments>['reject']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.attachments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.attachments>['reject']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.attachments>['reject']['post']>[0]
      options?: Parameters<ReturnType<typeof client.attachments>['reject']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAttachmentsAttachmentIdRejectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.attachments(params).reject.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAttachmentsAttachmentIdReject<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.attachments>['reject']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.attachments>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.attachments>['reject']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.attachments>['reject']['post']>[0]
          options?: Parameters<ReturnType<typeof client.attachments>['reject']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAttachmentsAttachmentIdRejectMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostCoreNetworksCoreNetworkIdCoreNetworkPolicyVersionsPolicyVersionIdRestoreMutationKey() {
  return [
    'core-networks',
    '/core-networks/{coreNetworkId}/core-network-policy-versions/{policyVersionId}/restore',
    'POST',
  ] as const
}

export function getPostCoreNetworksCoreNetworkIdCoreNetworkPolicyVersionsPolicyVersionIdRestoreMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['core-networks']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['core-networks']>['core-network-policy-versions']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostCoreNetworksCoreNetworkIdCoreNetworkPolicyVersionsPolicyVersionIdRestoreMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['core-networks'](params)
        ['core-network-policy-versions'](params2)
        .restore.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostCoreNetworksCoreNetworkIdCoreNetworkPolicyVersionsPolicyVersionIdRestore<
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
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['core-networks']>[0],
  params2: () => Parameters<
    ReturnType<(typeof client)['core-networks']>['core-network-policy-versions']
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostCoreNetworksCoreNetworkIdCoreNetworkPolicyVersionsPolicyVersionIdRestoreMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostGlobalNetworksGlobalNetworkIdRouteAnalysesMutationKey() {
  return ['global-networks', '/global-networks/{globalNetworkId}/route-analyses', 'POST'] as const
}

export function getPostGlobalNetworksGlobalNetworkIdRouteAnalysesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['global-networks']>['route-analyses']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['global-networks']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['global-networks']>['route-analyses']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['global-networks']>['route-analyses']['post']>[0]
      options?: Parameters<
        ReturnType<(typeof client)['global-networks']>['route-analyses']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGlobalNetworksGlobalNetworkIdRouteAnalysesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['global-networks'](params)['route-analyses'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function injectPostGlobalNetworksGlobalNetworkIdRouteAnalyses<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['global-networks']>['route-analyses']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['global-networks']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['global-networks']>['route-analyses']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client)['global-networks']>['route-analyses']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['global-networks']>['route-analyses']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostGlobalNetworksGlobalNetworkIdRouteAnalysesMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPatchGlobalNetworksGlobalNetworkIdNetworkResourcesResourceArnMetadataMutationKey() {
  return [
    'global-networks',
    '/global-networks/{globalNetworkId}/network-resources/{resourceArn}/metadata',
    'PATCH',
  ] as const
}

export function getPatchGlobalNetworksGlobalNetworkIdNetworkResourcesResourceArnMetadataMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['global-networks']>[0],
  params2: Parameters<ReturnType<(typeof client)['global-networks']>['network-resources']>[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getPatchGlobalNetworksGlobalNetworkIdNetworkResourcesResourceArnMetadataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['global-networks'](params)
        ['network-resources'](params2)
        .metadata.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchGlobalNetworksGlobalNetworkIdNetworkResourcesResourceArnMetadata<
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
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['global-networks']>[0],
  params2: () => Parameters<ReturnType<(typeof client)['global-networks']>['network-resources']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPatchGlobalNetworksGlobalNetworkIdNetworkResourcesResourceArnMetadataMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}
