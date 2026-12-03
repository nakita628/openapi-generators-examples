import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getXAmzTargetOvertureServiceAcceptDirectConnectGatewayAssociationProposalKey() {
  return ['#X-Amz-Target=OvertureService.AcceptDirectConnectGatewayAssociationProposal'] as const
}

export function getXAmzTargetOvertureServiceAllocateConnectionOnInterconnectKey() {
  return ['#X-Amz-Target=OvertureService.AllocateConnectionOnInterconnect'] as const
}

export function getXAmzTargetOvertureServiceAllocateHostedConnectionKey() {
  return ['#X-Amz-Target=OvertureService.AllocateHostedConnection'] as const
}

export function getXAmzTargetOvertureServiceAllocatePrivateVirtualInterfaceKey() {
  return ['#X-Amz-Target=OvertureService.AllocatePrivateVirtualInterface'] as const
}

export function getXAmzTargetOvertureServiceAllocatePublicVirtualInterfaceKey() {
  return ['#X-Amz-Target=OvertureService.AllocatePublicVirtualInterface'] as const
}

export function getXAmzTargetOvertureServiceAllocateTransitVirtualInterfaceKey() {
  return ['#X-Amz-Target=OvertureService.AllocateTransitVirtualInterface'] as const
}

export function getXAmzTargetOvertureServiceAssociateConnectionWithLagKey() {
  return ['#X-Amz-Target=OvertureService.AssociateConnectionWithLag'] as const
}

export function getXAmzTargetOvertureServiceAssociateHostedConnectionKey() {
  return ['#X-Amz-Target=OvertureService.AssociateHostedConnection'] as const
}

export function getXAmzTargetOvertureServiceAssociateMacSecKeyKey() {
  return ['#X-Amz-Target=OvertureService.AssociateMacSecKey'] as const
}

export function getXAmzTargetOvertureServiceAssociateVirtualInterfaceKey() {
  return ['#X-Amz-Target=OvertureService.AssociateVirtualInterface'] as const
}

export function getXAmzTargetOvertureServiceConfirmConnectionKey() {
  return ['#X-Amz-Target=OvertureService.ConfirmConnection'] as const
}

export function getXAmzTargetOvertureServiceConfirmCustomerAgreementKey() {
  return ['#X-Amz-Target=OvertureService.ConfirmCustomerAgreement'] as const
}

export function getXAmzTargetOvertureServiceConfirmPrivateVirtualInterfaceKey() {
  return ['#X-Amz-Target=OvertureService.ConfirmPrivateVirtualInterface'] as const
}

export function getXAmzTargetOvertureServiceConfirmPublicVirtualInterfaceKey() {
  return ['#X-Amz-Target=OvertureService.ConfirmPublicVirtualInterface'] as const
}

export function getXAmzTargetOvertureServiceConfirmTransitVirtualInterfaceKey() {
  return ['#X-Amz-Target=OvertureService.ConfirmTransitVirtualInterface'] as const
}

export function getXAmzTargetOvertureServiceCreateBGPPeerKey() {
  return ['#X-Amz-Target=OvertureService.CreateBGPPeer'] as const
}

export function getXAmzTargetOvertureServiceCreateConnectionKey() {
  return ['#X-Amz-Target=OvertureService.CreateConnection'] as const
}

export function getXAmzTargetOvertureServiceCreateDirectConnectGatewayKey() {
  return ['#X-Amz-Target=OvertureService.CreateDirectConnectGateway'] as const
}

export function getXAmzTargetOvertureServiceCreateDirectConnectGatewayAssociationKey() {
  return ['#X-Amz-Target=OvertureService.CreateDirectConnectGatewayAssociation'] as const
}

export function getXAmzTargetOvertureServiceCreateDirectConnectGatewayAssociationProposalKey() {
  return ['#X-Amz-Target=OvertureService.CreateDirectConnectGatewayAssociationProposal'] as const
}

export function getXAmzTargetOvertureServiceCreateInterconnectKey() {
  return ['#X-Amz-Target=OvertureService.CreateInterconnect'] as const
}

export function getXAmzTargetOvertureServiceCreateLagKey() {
  return ['#X-Amz-Target=OvertureService.CreateLag'] as const
}

export function getXAmzTargetOvertureServiceCreatePrivateVirtualInterfaceKey() {
  return ['#X-Amz-Target=OvertureService.CreatePrivateVirtualInterface'] as const
}

export function getXAmzTargetOvertureServiceCreatePublicVirtualInterfaceKey() {
  return ['#X-Amz-Target=OvertureService.CreatePublicVirtualInterface'] as const
}

export function getXAmzTargetOvertureServiceCreateTransitVirtualInterfaceKey() {
  return ['#X-Amz-Target=OvertureService.CreateTransitVirtualInterface'] as const
}

export function getXAmzTargetOvertureServiceDeleteBGPPeerKey() {
  return ['#X-Amz-Target=OvertureService.DeleteBGPPeer'] as const
}

export function getXAmzTargetOvertureServiceDeleteConnectionKey() {
  return ['#X-Amz-Target=OvertureService.DeleteConnection'] as const
}

export function getXAmzTargetOvertureServiceDeleteDirectConnectGatewayKey() {
  return ['#X-Amz-Target=OvertureService.DeleteDirectConnectGateway'] as const
}

export function getXAmzTargetOvertureServiceDeleteDirectConnectGatewayAssociationKey() {
  return ['#X-Amz-Target=OvertureService.DeleteDirectConnectGatewayAssociation'] as const
}

export function getXAmzTargetOvertureServiceDeleteDirectConnectGatewayAssociationProposalKey() {
  return ['#X-Amz-Target=OvertureService.DeleteDirectConnectGatewayAssociationProposal'] as const
}

export function getXAmzTargetOvertureServiceDeleteInterconnectKey() {
  return ['#X-Amz-Target=OvertureService.DeleteInterconnect'] as const
}

export function getXAmzTargetOvertureServiceDeleteLagKey() {
  return ['#X-Amz-Target=OvertureService.DeleteLag'] as const
}

export function getXAmzTargetOvertureServiceDeleteVirtualInterfaceKey() {
  return ['#X-Amz-Target=OvertureService.DeleteVirtualInterface'] as const
}

export function getXAmzTargetOvertureServiceDescribeConnectionLoaKey() {
  return ['#X-Amz-Target=OvertureService.DescribeConnectionLoa'] as const
}

export function getXAmzTargetOvertureServiceDescribeConnectionsKey() {
  return ['#X-Amz-Target=OvertureService.DescribeConnections'] as const
}

export function getXAmzTargetOvertureServiceDescribeConnectionsOnInterconnectKey() {
  return ['#X-Amz-Target=OvertureService.DescribeConnectionsOnInterconnect'] as const
}

export function getXAmzTargetOvertureServiceDescribeCustomerMetadataKey() {
  return ['#X-Amz-Target=OvertureService.DescribeCustomerMetadata'] as const
}

export function getXAmzTargetOvertureServiceDescribeDirectConnectGatewayAssociationProposalsKey() {
  return ['#X-Amz-Target=OvertureService.DescribeDirectConnectGatewayAssociationProposals'] as const
}

export function getXAmzTargetOvertureServiceDescribeDirectConnectGatewayAssociationsKey() {
  return ['#X-Amz-Target=OvertureService.DescribeDirectConnectGatewayAssociations'] as const
}

export function getXAmzTargetOvertureServiceDescribeDirectConnectGatewayAttachmentsKey() {
  return ['#X-Amz-Target=OvertureService.DescribeDirectConnectGatewayAttachments'] as const
}

export function getXAmzTargetOvertureServiceDescribeDirectConnectGatewaysKey() {
  return ['#X-Amz-Target=OvertureService.DescribeDirectConnectGateways'] as const
}

export function getXAmzTargetOvertureServiceDescribeHostedConnectionsKey() {
  return ['#X-Amz-Target=OvertureService.DescribeHostedConnections'] as const
}

export function getXAmzTargetOvertureServiceDescribeInterconnectLoaKey() {
  return ['#X-Amz-Target=OvertureService.DescribeInterconnectLoa'] as const
}

export function getXAmzTargetOvertureServiceDescribeInterconnectsKey() {
  return ['#X-Amz-Target=OvertureService.DescribeInterconnects'] as const
}

export function getXAmzTargetOvertureServiceDescribeLagsKey() {
  return ['#X-Amz-Target=OvertureService.DescribeLags'] as const
}

export function getXAmzTargetOvertureServiceDescribeLoaKey() {
  return ['#X-Amz-Target=OvertureService.DescribeLoa'] as const
}

export function getXAmzTargetOvertureServiceDescribeLocationsKey() {
  return ['#X-Amz-Target=OvertureService.DescribeLocations'] as const
}

export function getXAmzTargetOvertureServiceDescribeRouterConfigurationKey() {
  return ['#X-Amz-Target=OvertureService.DescribeRouterConfiguration'] as const
}

export function getXAmzTargetOvertureServiceDescribeTagsKey() {
  return ['#X-Amz-Target=OvertureService.DescribeTags'] as const
}

export function getXAmzTargetOvertureServiceDescribeVirtualGatewaysKey() {
  return ['#X-Amz-Target=OvertureService.DescribeVirtualGateways'] as const
}

export function getXAmzTargetOvertureServiceDescribeVirtualInterfacesKey() {
  return ['#X-Amz-Target=OvertureService.DescribeVirtualInterfaces'] as const
}

export function getXAmzTargetOvertureServiceDisassociateConnectionFromLagKey() {
  return ['#X-Amz-Target=OvertureService.DisassociateConnectionFromLag'] as const
}

export function getXAmzTargetOvertureServiceDisassociateMacSecKeyKey() {
  return ['#X-Amz-Target=OvertureService.DisassociateMacSecKey'] as const
}

export function getXAmzTargetOvertureServiceListVirtualInterfaceTestHistoryKey() {
  return ['#X-Amz-Target=OvertureService.ListVirtualInterfaceTestHistory'] as const
}

export function getXAmzTargetOvertureServiceStartBgpFailoverTestKey() {
  return ['#X-Amz-Target=OvertureService.StartBgpFailoverTest'] as const
}

export function getXAmzTargetOvertureServiceStopBgpFailoverTestKey() {
  return ['#X-Amz-Target=OvertureService.StopBgpFailoverTest'] as const
}

export function getXAmzTargetOvertureServiceTagResourceKey() {
  return ['#X-Amz-Target=OvertureService.TagResource'] as const
}

export function getXAmzTargetOvertureServiceUntagResourceKey() {
  return ['#X-Amz-Target=OvertureService.UntagResource'] as const
}

export function getXAmzTargetOvertureServiceUpdateConnectionKey() {
  return ['#X-Amz-Target=OvertureService.UpdateConnection'] as const
}

export function getXAmzTargetOvertureServiceUpdateDirectConnectGatewayKey() {
  return ['#X-Amz-Target=OvertureService.UpdateDirectConnectGateway'] as const
}

export function getXAmzTargetOvertureServiceUpdateDirectConnectGatewayAssociationKey() {
  return ['#X-Amz-Target=OvertureService.UpdateDirectConnectGatewayAssociation'] as const
}

export function getXAmzTargetOvertureServiceUpdateLagKey() {
  return ['#X-Amz-Target=OvertureService.UpdateLag'] as const
}

export function getXAmzTargetOvertureServiceUpdateVirtualInterfaceAttributesKey() {
  return ['#X-Amz-Target=OvertureService.UpdateVirtualInterfaceAttributes'] as const
}

export function getPostXAmzTargetOvertureServiceAcceptDirectConnectGatewayAssociationProposalMutationKey() {
  return [
    '#X-Amz-Target=OvertureService.AcceptDirectConnectGatewayAssociationProposal',
    '/#X-Amz-Target=OvertureService.AcceptDirectConnectGatewayAssociationProposal',
    'POST',
  ] as const
}

export function getPostXAmzTargetOvertureServiceAcceptDirectConnectGatewayAssociationProposalMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=OvertureService.AcceptDirectConnectGatewayAssociationProposal']['post']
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
          (typeof client)['#X-Amz-Target=OvertureService.AcceptDirectConnectGatewayAssociationProposal']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=OvertureService.AcceptDirectConnectGatewayAssociationProposal']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OvertureService.AcceptDirectConnectGatewayAssociationProposal']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetOvertureServiceAcceptDirectConnectGatewayAssociationProposalMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=OvertureService.AcceptDirectConnectGatewayAssociationProposal'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOvertureServiceAcceptDirectConnectGatewayAssociationProposal<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=OvertureService.AcceptDirectConnectGatewayAssociationProposal']['post']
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
                (typeof client)['#X-Amz-Target=OvertureService.AcceptDirectConnectGatewayAssociationProposal']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OvertureService.AcceptDirectConnectGatewayAssociationProposal']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OvertureService.AcceptDirectConnectGatewayAssociationProposal']['post']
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
      getPostXAmzTargetOvertureServiceAcceptDirectConnectGatewayAssociationProposalMutationOptions<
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

export function getPostXAmzTargetOvertureServiceAllocateConnectionOnInterconnectMutationKey() {
  return [
    '#X-Amz-Target=OvertureService.AllocateConnectionOnInterconnect',
    '/#X-Amz-Target=OvertureService.AllocateConnectionOnInterconnect',
    'POST',
  ] as const
}

export function getPostXAmzTargetOvertureServiceAllocateConnectionOnInterconnectMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=OvertureService.AllocateConnectionOnInterconnect']['post']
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
          (typeof client)['#X-Amz-Target=OvertureService.AllocateConnectionOnInterconnect']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=OvertureService.AllocateConnectionOnInterconnect']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OvertureService.AllocateConnectionOnInterconnect']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOvertureServiceAllocateConnectionOnInterconnectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=OvertureService.AllocateConnectionOnInterconnect'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOvertureServiceAllocateConnectionOnInterconnect<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=OvertureService.AllocateConnectionOnInterconnect']['post']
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
                (typeof client)['#X-Amz-Target=OvertureService.AllocateConnectionOnInterconnect']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OvertureService.AllocateConnectionOnInterconnect']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OvertureService.AllocateConnectionOnInterconnect']['post']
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
      getPostXAmzTargetOvertureServiceAllocateConnectionOnInterconnectMutationOptions<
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

export function getPostXAmzTargetOvertureServiceAllocateHostedConnectionMutationKey() {
  return [
    '#X-Amz-Target=OvertureService.AllocateHostedConnection',
    '/#X-Amz-Target=OvertureService.AllocateHostedConnection',
    'POST',
  ] as const
}

export function getPostXAmzTargetOvertureServiceAllocateHostedConnectionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OvertureService.AllocateHostedConnection']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=OvertureService.AllocateHostedConnection']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=OvertureService.AllocateHostedConnection']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OvertureService.AllocateHostedConnection']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOvertureServiceAllocateHostedConnectionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=OvertureService.AllocateHostedConnection'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOvertureServiceAllocateHostedConnection<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OvertureService.AllocateHostedConnection']['post']>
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
                (typeof client)['#X-Amz-Target=OvertureService.AllocateHostedConnection']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OvertureService.AllocateHostedConnection']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OvertureService.AllocateHostedConnection']['post']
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
      getPostXAmzTargetOvertureServiceAllocateHostedConnectionMutationOptions<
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

export function getPostXAmzTargetOvertureServiceAllocatePrivateVirtualInterfaceMutationKey() {
  return [
    '#X-Amz-Target=OvertureService.AllocatePrivateVirtualInterface',
    '/#X-Amz-Target=OvertureService.AllocatePrivateVirtualInterface',
    'POST',
  ] as const
}

export function getPostXAmzTargetOvertureServiceAllocatePrivateVirtualInterfaceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=OvertureService.AllocatePrivateVirtualInterface']['post']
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
          (typeof client)['#X-Amz-Target=OvertureService.AllocatePrivateVirtualInterface']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=OvertureService.AllocatePrivateVirtualInterface']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OvertureService.AllocatePrivateVirtualInterface']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOvertureServiceAllocatePrivateVirtualInterfaceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=OvertureService.AllocatePrivateVirtualInterface'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOvertureServiceAllocatePrivateVirtualInterface<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=OvertureService.AllocatePrivateVirtualInterface']['post']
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
                (typeof client)['#X-Amz-Target=OvertureService.AllocatePrivateVirtualInterface']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OvertureService.AllocatePrivateVirtualInterface']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OvertureService.AllocatePrivateVirtualInterface']['post']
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
      getPostXAmzTargetOvertureServiceAllocatePrivateVirtualInterfaceMutationOptions<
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

export function getPostXAmzTargetOvertureServiceAllocatePublicVirtualInterfaceMutationKey() {
  return [
    '#X-Amz-Target=OvertureService.AllocatePublicVirtualInterface',
    '/#X-Amz-Target=OvertureService.AllocatePublicVirtualInterface',
    'POST',
  ] as const
}

export function getPostXAmzTargetOvertureServiceAllocatePublicVirtualInterfaceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=OvertureService.AllocatePublicVirtualInterface']['post']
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
          (typeof client)['#X-Amz-Target=OvertureService.AllocatePublicVirtualInterface']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=OvertureService.AllocatePublicVirtualInterface']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OvertureService.AllocatePublicVirtualInterface']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOvertureServiceAllocatePublicVirtualInterfaceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=OvertureService.AllocatePublicVirtualInterface'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOvertureServiceAllocatePublicVirtualInterface<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=OvertureService.AllocatePublicVirtualInterface']['post']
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
                (typeof client)['#X-Amz-Target=OvertureService.AllocatePublicVirtualInterface']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OvertureService.AllocatePublicVirtualInterface']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OvertureService.AllocatePublicVirtualInterface']['post']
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
      getPostXAmzTargetOvertureServiceAllocatePublicVirtualInterfaceMutationOptions<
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

export function getPostXAmzTargetOvertureServiceAllocateTransitVirtualInterfaceMutationKey() {
  return [
    '#X-Amz-Target=OvertureService.AllocateTransitVirtualInterface',
    '/#X-Amz-Target=OvertureService.AllocateTransitVirtualInterface',
    'POST',
  ] as const
}

export function getPostXAmzTargetOvertureServiceAllocateTransitVirtualInterfaceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=OvertureService.AllocateTransitVirtualInterface']['post']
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
          (typeof client)['#X-Amz-Target=OvertureService.AllocateTransitVirtualInterface']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=OvertureService.AllocateTransitVirtualInterface']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OvertureService.AllocateTransitVirtualInterface']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOvertureServiceAllocateTransitVirtualInterfaceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=OvertureService.AllocateTransitVirtualInterface'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOvertureServiceAllocateTransitVirtualInterface<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=OvertureService.AllocateTransitVirtualInterface']['post']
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
                (typeof client)['#X-Amz-Target=OvertureService.AllocateTransitVirtualInterface']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OvertureService.AllocateTransitVirtualInterface']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OvertureService.AllocateTransitVirtualInterface']['post']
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
      getPostXAmzTargetOvertureServiceAllocateTransitVirtualInterfaceMutationOptions<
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

export function getPostXAmzTargetOvertureServiceAssociateConnectionWithLagMutationKey() {
  return [
    '#X-Amz-Target=OvertureService.AssociateConnectionWithLag',
    '/#X-Amz-Target=OvertureService.AssociateConnectionWithLag',
    'POST',
  ] as const
}

export function getPostXAmzTargetOvertureServiceAssociateConnectionWithLagMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=OvertureService.AssociateConnectionWithLag']['post']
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
          (typeof client)['#X-Amz-Target=OvertureService.AssociateConnectionWithLag']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=OvertureService.AssociateConnectionWithLag']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OvertureService.AssociateConnectionWithLag']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOvertureServiceAssociateConnectionWithLagMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=OvertureService.AssociateConnectionWithLag'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOvertureServiceAssociateConnectionWithLag<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=OvertureService.AssociateConnectionWithLag']['post']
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
                (typeof client)['#X-Amz-Target=OvertureService.AssociateConnectionWithLag']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OvertureService.AssociateConnectionWithLag']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OvertureService.AssociateConnectionWithLag']['post']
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
      getPostXAmzTargetOvertureServiceAssociateConnectionWithLagMutationOptions<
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

export function getPostXAmzTargetOvertureServiceAssociateHostedConnectionMutationKey() {
  return [
    '#X-Amz-Target=OvertureService.AssociateHostedConnection',
    '/#X-Amz-Target=OvertureService.AssociateHostedConnection',
    'POST',
  ] as const
}

export function getPostXAmzTargetOvertureServiceAssociateHostedConnectionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OvertureService.AssociateHostedConnection']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=OvertureService.AssociateHostedConnection']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=OvertureService.AssociateHostedConnection']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OvertureService.AssociateHostedConnection']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOvertureServiceAssociateHostedConnectionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=OvertureService.AssociateHostedConnection'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOvertureServiceAssociateHostedConnection<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OvertureService.AssociateHostedConnection']['post']>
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
                (typeof client)['#X-Amz-Target=OvertureService.AssociateHostedConnection']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OvertureService.AssociateHostedConnection']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OvertureService.AssociateHostedConnection']['post']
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
      getPostXAmzTargetOvertureServiceAssociateHostedConnectionMutationOptions<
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

export function getPostXAmzTargetOvertureServiceAssociateMacSecKeyMutationKey() {
  return [
    '#X-Amz-Target=OvertureService.AssociateMacSecKey',
    '/#X-Amz-Target=OvertureService.AssociateMacSecKey',
    'POST',
  ] as const
}

export function getPostXAmzTargetOvertureServiceAssociateMacSecKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OvertureService.AssociateMacSecKey']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=OvertureService.AssociateMacSecKey']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=OvertureService.AssociateMacSecKey']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OvertureService.AssociateMacSecKey']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOvertureServiceAssociateMacSecKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=OvertureService.AssociateMacSecKey'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOvertureServiceAssociateMacSecKey<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OvertureService.AssociateMacSecKey']['post']>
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
                (typeof client)['#X-Amz-Target=OvertureService.AssociateMacSecKey']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OvertureService.AssociateMacSecKey']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OvertureService.AssociateMacSecKey']['post']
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
    const mutationDefaults = getPostXAmzTargetOvertureServiceAssociateMacSecKeyMutationOptions<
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

export function getPostXAmzTargetOvertureServiceAssociateVirtualInterfaceMutationKey() {
  return [
    '#X-Amz-Target=OvertureService.AssociateVirtualInterface',
    '/#X-Amz-Target=OvertureService.AssociateVirtualInterface',
    'POST',
  ] as const
}

export function getPostXAmzTargetOvertureServiceAssociateVirtualInterfaceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OvertureService.AssociateVirtualInterface']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=OvertureService.AssociateVirtualInterface']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=OvertureService.AssociateVirtualInterface']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OvertureService.AssociateVirtualInterface']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOvertureServiceAssociateVirtualInterfaceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=OvertureService.AssociateVirtualInterface'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOvertureServiceAssociateVirtualInterface<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OvertureService.AssociateVirtualInterface']['post']>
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
                (typeof client)['#X-Amz-Target=OvertureService.AssociateVirtualInterface']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OvertureService.AssociateVirtualInterface']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OvertureService.AssociateVirtualInterface']['post']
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
      getPostXAmzTargetOvertureServiceAssociateVirtualInterfaceMutationOptions<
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

export function getPostXAmzTargetOvertureServiceConfirmConnectionMutationKey() {
  return [
    '#X-Amz-Target=OvertureService.ConfirmConnection',
    '/#X-Amz-Target=OvertureService.ConfirmConnection',
    'POST',
  ] as const
}

export function getPostXAmzTargetOvertureServiceConfirmConnectionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OvertureService.ConfirmConnection']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=OvertureService.ConfirmConnection']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=OvertureService.ConfirmConnection']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OvertureService.ConfirmConnection']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOvertureServiceConfirmConnectionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=OvertureService.ConfirmConnection'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOvertureServiceConfirmConnection<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OvertureService.ConfirmConnection']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=OvertureService.ConfirmConnection']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OvertureService.ConfirmConnection']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OvertureService.ConfirmConnection']['post']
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
    const mutationDefaults = getPostXAmzTargetOvertureServiceConfirmConnectionMutationOptions<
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

export function getPostXAmzTargetOvertureServiceConfirmCustomerAgreementMutationKey() {
  return [
    '#X-Amz-Target=OvertureService.ConfirmCustomerAgreement',
    '/#X-Amz-Target=OvertureService.ConfirmCustomerAgreement',
    'POST',
  ] as const
}

export function getPostXAmzTargetOvertureServiceConfirmCustomerAgreementMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OvertureService.ConfirmCustomerAgreement']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=OvertureService.ConfirmCustomerAgreement']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=OvertureService.ConfirmCustomerAgreement']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OvertureService.ConfirmCustomerAgreement']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOvertureServiceConfirmCustomerAgreementMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=OvertureService.ConfirmCustomerAgreement'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOvertureServiceConfirmCustomerAgreement<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OvertureService.ConfirmCustomerAgreement']['post']>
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
                (typeof client)['#X-Amz-Target=OvertureService.ConfirmCustomerAgreement']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OvertureService.ConfirmCustomerAgreement']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OvertureService.ConfirmCustomerAgreement']['post']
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
      getPostXAmzTargetOvertureServiceConfirmCustomerAgreementMutationOptions<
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

export function getPostXAmzTargetOvertureServiceConfirmPrivateVirtualInterfaceMutationKey() {
  return [
    '#X-Amz-Target=OvertureService.ConfirmPrivateVirtualInterface',
    '/#X-Amz-Target=OvertureService.ConfirmPrivateVirtualInterface',
    'POST',
  ] as const
}

export function getPostXAmzTargetOvertureServiceConfirmPrivateVirtualInterfaceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=OvertureService.ConfirmPrivateVirtualInterface']['post']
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
          (typeof client)['#X-Amz-Target=OvertureService.ConfirmPrivateVirtualInterface']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=OvertureService.ConfirmPrivateVirtualInterface']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OvertureService.ConfirmPrivateVirtualInterface']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOvertureServiceConfirmPrivateVirtualInterfaceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=OvertureService.ConfirmPrivateVirtualInterface'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOvertureServiceConfirmPrivateVirtualInterface<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=OvertureService.ConfirmPrivateVirtualInterface']['post']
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
                (typeof client)['#X-Amz-Target=OvertureService.ConfirmPrivateVirtualInterface']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OvertureService.ConfirmPrivateVirtualInterface']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OvertureService.ConfirmPrivateVirtualInterface']['post']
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
      getPostXAmzTargetOvertureServiceConfirmPrivateVirtualInterfaceMutationOptions<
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

export function getPostXAmzTargetOvertureServiceConfirmPublicVirtualInterfaceMutationKey() {
  return [
    '#X-Amz-Target=OvertureService.ConfirmPublicVirtualInterface',
    '/#X-Amz-Target=OvertureService.ConfirmPublicVirtualInterface',
    'POST',
  ] as const
}

export function getPostXAmzTargetOvertureServiceConfirmPublicVirtualInterfaceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=OvertureService.ConfirmPublicVirtualInterface']['post']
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
          (typeof client)['#X-Amz-Target=OvertureService.ConfirmPublicVirtualInterface']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=OvertureService.ConfirmPublicVirtualInterface']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OvertureService.ConfirmPublicVirtualInterface']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOvertureServiceConfirmPublicVirtualInterfaceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=OvertureService.ConfirmPublicVirtualInterface'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOvertureServiceConfirmPublicVirtualInterface<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=OvertureService.ConfirmPublicVirtualInterface']['post']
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
                (typeof client)['#X-Amz-Target=OvertureService.ConfirmPublicVirtualInterface']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OvertureService.ConfirmPublicVirtualInterface']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OvertureService.ConfirmPublicVirtualInterface']['post']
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
      getPostXAmzTargetOvertureServiceConfirmPublicVirtualInterfaceMutationOptions<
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

export function getPostXAmzTargetOvertureServiceConfirmTransitVirtualInterfaceMutationKey() {
  return [
    '#X-Amz-Target=OvertureService.ConfirmTransitVirtualInterface',
    '/#X-Amz-Target=OvertureService.ConfirmTransitVirtualInterface',
    'POST',
  ] as const
}

export function getPostXAmzTargetOvertureServiceConfirmTransitVirtualInterfaceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=OvertureService.ConfirmTransitVirtualInterface']['post']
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
          (typeof client)['#X-Amz-Target=OvertureService.ConfirmTransitVirtualInterface']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=OvertureService.ConfirmTransitVirtualInterface']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OvertureService.ConfirmTransitVirtualInterface']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOvertureServiceConfirmTransitVirtualInterfaceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=OvertureService.ConfirmTransitVirtualInterface'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOvertureServiceConfirmTransitVirtualInterface<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=OvertureService.ConfirmTransitVirtualInterface']['post']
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
                (typeof client)['#X-Amz-Target=OvertureService.ConfirmTransitVirtualInterface']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OvertureService.ConfirmTransitVirtualInterface']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OvertureService.ConfirmTransitVirtualInterface']['post']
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
      getPostXAmzTargetOvertureServiceConfirmTransitVirtualInterfaceMutationOptions<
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

export function getPostXAmzTargetOvertureServiceCreateBGPPeerMutationKey() {
  return [
    '#X-Amz-Target=OvertureService.CreateBGPPeer',
    '/#X-Amz-Target=OvertureService.CreateBGPPeer',
    'POST',
  ] as const
}

export function getPostXAmzTargetOvertureServiceCreateBGPPeerMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OvertureService.CreateBGPPeer']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=OvertureService.CreateBGPPeer']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=OvertureService.CreateBGPPeer']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=OvertureService.CreateBGPPeer']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOvertureServiceCreateBGPPeerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=OvertureService.CreateBGPPeer'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOvertureServiceCreateBGPPeer<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OvertureService.CreateBGPPeer']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=OvertureService.CreateBGPPeer']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OvertureService.CreateBGPPeer']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OvertureService.CreateBGPPeer']['post']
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
    const mutationDefaults = getPostXAmzTargetOvertureServiceCreateBGPPeerMutationOptions<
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

export function getPostXAmzTargetOvertureServiceCreateConnectionMutationKey() {
  return [
    '#X-Amz-Target=OvertureService.CreateConnection',
    '/#X-Amz-Target=OvertureService.CreateConnection',
    'POST',
  ] as const
}

export function getPostXAmzTargetOvertureServiceCreateConnectionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OvertureService.CreateConnection']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=OvertureService.CreateConnection']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=OvertureService.CreateConnection']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OvertureService.CreateConnection']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOvertureServiceCreateConnectionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=OvertureService.CreateConnection'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOvertureServiceCreateConnection<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OvertureService.CreateConnection']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=OvertureService.CreateConnection']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OvertureService.CreateConnection']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OvertureService.CreateConnection']['post']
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
    const mutationDefaults = getPostXAmzTargetOvertureServiceCreateConnectionMutationOptions<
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

export function getPostXAmzTargetOvertureServiceCreateDirectConnectGatewayMutationKey() {
  return [
    '#X-Amz-Target=OvertureService.CreateDirectConnectGateway',
    '/#X-Amz-Target=OvertureService.CreateDirectConnectGateway',
    'POST',
  ] as const
}

export function getPostXAmzTargetOvertureServiceCreateDirectConnectGatewayMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=OvertureService.CreateDirectConnectGateway']['post']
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
          (typeof client)['#X-Amz-Target=OvertureService.CreateDirectConnectGateway']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=OvertureService.CreateDirectConnectGateway']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OvertureService.CreateDirectConnectGateway']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOvertureServiceCreateDirectConnectGatewayMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=OvertureService.CreateDirectConnectGateway'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOvertureServiceCreateDirectConnectGateway<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=OvertureService.CreateDirectConnectGateway']['post']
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
                (typeof client)['#X-Amz-Target=OvertureService.CreateDirectConnectGateway']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OvertureService.CreateDirectConnectGateway']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OvertureService.CreateDirectConnectGateway']['post']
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
      getPostXAmzTargetOvertureServiceCreateDirectConnectGatewayMutationOptions<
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

export function getPostXAmzTargetOvertureServiceCreateDirectConnectGatewayAssociationMutationKey() {
  return [
    '#X-Amz-Target=OvertureService.CreateDirectConnectGatewayAssociation',
    '/#X-Amz-Target=OvertureService.CreateDirectConnectGatewayAssociation',
    'POST',
  ] as const
}

export function getPostXAmzTargetOvertureServiceCreateDirectConnectGatewayAssociationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=OvertureService.CreateDirectConnectGatewayAssociation']['post']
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
          (typeof client)['#X-Amz-Target=OvertureService.CreateDirectConnectGatewayAssociation']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=OvertureService.CreateDirectConnectGatewayAssociation']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OvertureService.CreateDirectConnectGatewayAssociation']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOvertureServiceCreateDirectConnectGatewayAssociationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=OvertureService.CreateDirectConnectGatewayAssociation'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOvertureServiceCreateDirectConnectGatewayAssociation<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=OvertureService.CreateDirectConnectGatewayAssociation']['post']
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
                (typeof client)['#X-Amz-Target=OvertureService.CreateDirectConnectGatewayAssociation']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OvertureService.CreateDirectConnectGatewayAssociation']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OvertureService.CreateDirectConnectGatewayAssociation']['post']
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
      getPostXAmzTargetOvertureServiceCreateDirectConnectGatewayAssociationMutationOptions<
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

export function getPostXAmzTargetOvertureServiceCreateDirectConnectGatewayAssociationProposalMutationKey() {
  return [
    '#X-Amz-Target=OvertureService.CreateDirectConnectGatewayAssociationProposal',
    '/#X-Amz-Target=OvertureService.CreateDirectConnectGatewayAssociationProposal',
    'POST',
  ] as const
}

export function getPostXAmzTargetOvertureServiceCreateDirectConnectGatewayAssociationProposalMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=OvertureService.CreateDirectConnectGatewayAssociationProposal']['post']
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
          (typeof client)['#X-Amz-Target=OvertureService.CreateDirectConnectGatewayAssociationProposal']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=OvertureService.CreateDirectConnectGatewayAssociationProposal']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OvertureService.CreateDirectConnectGatewayAssociationProposal']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetOvertureServiceCreateDirectConnectGatewayAssociationProposalMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=OvertureService.CreateDirectConnectGatewayAssociationProposal'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOvertureServiceCreateDirectConnectGatewayAssociationProposal<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=OvertureService.CreateDirectConnectGatewayAssociationProposal']['post']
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
                (typeof client)['#X-Amz-Target=OvertureService.CreateDirectConnectGatewayAssociationProposal']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OvertureService.CreateDirectConnectGatewayAssociationProposal']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OvertureService.CreateDirectConnectGatewayAssociationProposal']['post']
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
      getPostXAmzTargetOvertureServiceCreateDirectConnectGatewayAssociationProposalMutationOptions<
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

export function getPostXAmzTargetOvertureServiceCreateInterconnectMutationKey() {
  return [
    '#X-Amz-Target=OvertureService.CreateInterconnect',
    '/#X-Amz-Target=OvertureService.CreateInterconnect',
    'POST',
  ] as const
}

export function getPostXAmzTargetOvertureServiceCreateInterconnectMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OvertureService.CreateInterconnect']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=OvertureService.CreateInterconnect']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=OvertureService.CreateInterconnect']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OvertureService.CreateInterconnect']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOvertureServiceCreateInterconnectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=OvertureService.CreateInterconnect'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOvertureServiceCreateInterconnect<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OvertureService.CreateInterconnect']['post']>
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
                (typeof client)['#X-Amz-Target=OvertureService.CreateInterconnect']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OvertureService.CreateInterconnect']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OvertureService.CreateInterconnect']['post']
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
    const mutationDefaults = getPostXAmzTargetOvertureServiceCreateInterconnectMutationOptions<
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

export function getPostXAmzTargetOvertureServiceCreateLagMutationKey() {
  return [
    '#X-Amz-Target=OvertureService.CreateLag',
    '/#X-Amz-Target=OvertureService.CreateLag',
    'POST',
  ] as const
}

export function getPostXAmzTargetOvertureServiceCreateLagMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OvertureService.CreateLag']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=OvertureService.CreateLag']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=OvertureService.CreateLag']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=OvertureService.CreateLag']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOvertureServiceCreateLagMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=OvertureService.CreateLag'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOvertureServiceCreateLag<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OvertureService.CreateLag']['post']>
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
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=OvertureService.CreateLag']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=OvertureService.CreateLag']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OvertureService.CreateLag']['post']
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
    const mutationDefaults = getPostXAmzTargetOvertureServiceCreateLagMutationOptions<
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

export function getPostXAmzTargetOvertureServiceCreatePrivateVirtualInterfaceMutationKey() {
  return [
    '#X-Amz-Target=OvertureService.CreatePrivateVirtualInterface',
    '/#X-Amz-Target=OvertureService.CreatePrivateVirtualInterface',
    'POST',
  ] as const
}

export function getPostXAmzTargetOvertureServiceCreatePrivateVirtualInterfaceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=OvertureService.CreatePrivateVirtualInterface']['post']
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
          (typeof client)['#X-Amz-Target=OvertureService.CreatePrivateVirtualInterface']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=OvertureService.CreatePrivateVirtualInterface']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OvertureService.CreatePrivateVirtualInterface']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOvertureServiceCreatePrivateVirtualInterfaceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=OvertureService.CreatePrivateVirtualInterface'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOvertureServiceCreatePrivateVirtualInterface<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=OvertureService.CreatePrivateVirtualInterface']['post']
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
                (typeof client)['#X-Amz-Target=OvertureService.CreatePrivateVirtualInterface']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OvertureService.CreatePrivateVirtualInterface']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OvertureService.CreatePrivateVirtualInterface']['post']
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
      getPostXAmzTargetOvertureServiceCreatePrivateVirtualInterfaceMutationOptions<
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

export function getPostXAmzTargetOvertureServiceCreatePublicVirtualInterfaceMutationKey() {
  return [
    '#X-Amz-Target=OvertureService.CreatePublicVirtualInterface',
    '/#X-Amz-Target=OvertureService.CreatePublicVirtualInterface',
    'POST',
  ] as const
}

export function getPostXAmzTargetOvertureServiceCreatePublicVirtualInterfaceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=OvertureService.CreatePublicVirtualInterface']['post']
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
          (typeof client)['#X-Amz-Target=OvertureService.CreatePublicVirtualInterface']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=OvertureService.CreatePublicVirtualInterface']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OvertureService.CreatePublicVirtualInterface']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOvertureServiceCreatePublicVirtualInterfaceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=OvertureService.CreatePublicVirtualInterface'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOvertureServiceCreatePublicVirtualInterface<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=OvertureService.CreatePublicVirtualInterface']['post']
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
                (typeof client)['#X-Amz-Target=OvertureService.CreatePublicVirtualInterface']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OvertureService.CreatePublicVirtualInterface']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OvertureService.CreatePublicVirtualInterface']['post']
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
      getPostXAmzTargetOvertureServiceCreatePublicVirtualInterfaceMutationOptions<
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

export function getPostXAmzTargetOvertureServiceCreateTransitVirtualInterfaceMutationKey() {
  return [
    '#X-Amz-Target=OvertureService.CreateTransitVirtualInterface',
    '/#X-Amz-Target=OvertureService.CreateTransitVirtualInterface',
    'POST',
  ] as const
}

export function getPostXAmzTargetOvertureServiceCreateTransitVirtualInterfaceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=OvertureService.CreateTransitVirtualInterface']['post']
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
          (typeof client)['#X-Amz-Target=OvertureService.CreateTransitVirtualInterface']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=OvertureService.CreateTransitVirtualInterface']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OvertureService.CreateTransitVirtualInterface']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOvertureServiceCreateTransitVirtualInterfaceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=OvertureService.CreateTransitVirtualInterface'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOvertureServiceCreateTransitVirtualInterface<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=OvertureService.CreateTransitVirtualInterface']['post']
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
                (typeof client)['#X-Amz-Target=OvertureService.CreateTransitVirtualInterface']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OvertureService.CreateTransitVirtualInterface']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OvertureService.CreateTransitVirtualInterface']['post']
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
      getPostXAmzTargetOvertureServiceCreateTransitVirtualInterfaceMutationOptions<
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

export function getPostXAmzTargetOvertureServiceDeleteBGPPeerMutationKey() {
  return [
    '#X-Amz-Target=OvertureService.DeleteBGPPeer',
    '/#X-Amz-Target=OvertureService.DeleteBGPPeer',
    'POST',
  ] as const
}

export function getPostXAmzTargetOvertureServiceDeleteBGPPeerMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OvertureService.DeleteBGPPeer']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=OvertureService.DeleteBGPPeer']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=OvertureService.DeleteBGPPeer']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=OvertureService.DeleteBGPPeer']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOvertureServiceDeleteBGPPeerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=OvertureService.DeleteBGPPeer'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOvertureServiceDeleteBGPPeer<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OvertureService.DeleteBGPPeer']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=OvertureService.DeleteBGPPeer']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OvertureService.DeleteBGPPeer']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OvertureService.DeleteBGPPeer']['post']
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
    const mutationDefaults = getPostXAmzTargetOvertureServiceDeleteBGPPeerMutationOptions<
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

export function getPostXAmzTargetOvertureServiceDeleteConnectionMutationKey() {
  return [
    '#X-Amz-Target=OvertureService.DeleteConnection',
    '/#X-Amz-Target=OvertureService.DeleteConnection',
    'POST',
  ] as const
}

export function getPostXAmzTargetOvertureServiceDeleteConnectionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OvertureService.DeleteConnection']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=OvertureService.DeleteConnection']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=OvertureService.DeleteConnection']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OvertureService.DeleteConnection']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOvertureServiceDeleteConnectionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=OvertureService.DeleteConnection'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOvertureServiceDeleteConnection<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OvertureService.DeleteConnection']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=OvertureService.DeleteConnection']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OvertureService.DeleteConnection']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OvertureService.DeleteConnection']['post']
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
    const mutationDefaults = getPostXAmzTargetOvertureServiceDeleteConnectionMutationOptions<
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

export function getPostXAmzTargetOvertureServiceDeleteDirectConnectGatewayMutationKey() {
  return [
    '#X-Amz-Target=OvertureService.DeleteDirectConnectGateway',
    '/#X-Amz-Target=OvertureService.DeleteDirectConnectGateway',
    'POST',
  ] as const
}

export function getPostXAmzTargetOvertureServiceDeleteDirectConnectGatewayMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=OvertureService.DeleteDirectConnectGateway']['post']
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
          (typeof client)['#X-Amz-Target=OvertureService.DeleteDirectConnectGateway']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=OvertureService.DeleteDirectConnectGateway']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OvertureService.DeleteDirectConnectGateway']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOvertureServiceDeleteDirectConnectGatewayMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=OvertureService.DeleteDirectConnectGateway'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOvertureServiceDeleteDirectConnectGateway<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=OvertureService.DeleteDirectConnectGateway']['post']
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
                (typeof client)['#X-Amz-Target=OvertureService.DeleteDirectConnectGateway']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OvertureService.DeleteDirectConnectGateway']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OvertureService.DeleteDirectConnectGateway']['post']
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
      getPostXAmzTargetOvertureServiceDeleteDirectConnectGatewayMutationOptions<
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

export function getPostXAmzTargetOvertureServiceDeleteDirectConnectGatewayAssociationMutationKey() {
  return [
    '#X-Amz-Target=OvertureService.DeleteDirectConnectGatewayAssociation',
    '/#X-Amz-Target=OvertureService.DeleteDirectConnectGatewayAssociation',
    'POST',
  ] as const
}

export function getPostXAmzTargetOvertureServiceDeleteDirectConnectGatewayAssociationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=OvertureService.DeleteDirectConnectGatewayAssociation']['post']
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
          (typeof client)['#X-Amz-Target=OvertureService.DeleteDirectConnectGatewayAssociation']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=OvertureService.DeleteDirectConnectGatewayAssociation']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OvertureService.DeleteDirectConnectGatewayAssociation']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOvertureServiceDeleteDirectConnectGatewayAssociationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=OvertureService.DeleteDirectConnectGatewayAssociation'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOvertureServiceDeleteDirectConnectGatewayAssociation<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=OvertureService.DeleteDirectConnectGatewayAssociation']['post']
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
                (typeof client)['#X-Amz-Target=OvertureService.DeleteDirectConnectGatewayAssociation']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OvertureService.DeleteDirectConnectGatewayAssociation']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OvertureService.DeleteDirectConnectGatewayAssociation']['post']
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
      getPostXAmzTargetOvertureServiceDeleteDirectConnectGatewayAssociationMutationOptions<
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

export function getPostXAmzTargetOvertureServiceDeleteDirectConnectGatewayAssociationProposalMutationKey() {
  return [
    '#X-Amz-Target=OvertureService.DeleteDirectConnectGatewayAssociationProposal',
    '/#X-Amz-Target=OvertureService.DeleteDirectConnectGatewayAssociationProposal',
    'POST',
  ] as const
}

export function getPostXAmzTargetOvertureServiceDeleteDirectConnectGatewayAssociationProposalMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=OvertureService.DeleteDirectConnectGatewayAssociationProposal']['post']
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
          (typeof client)['#X-Amz-Target=OvertureService.DeleteDirectConnectGatewayAssociationProposal']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=OvertureService.DeleteDirectConnectGatewayAssociationProposal']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OvertureService.DeleteDirectConnectGatewayAssociationProposal']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetOvertureServiceDeleteDirectConnectGatewayAssociationProposalMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=OvertureService.DeleteDirectConnectGatewayAssociationProposal'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOvertureServiceDeleteDirectConnectGatewayAssociationProposal<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=OvertureService.DeleteDirectConnectGatewayAssociationProposal']['post']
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
                (typeof client)['#X-Amz-Target=OvertureService.DeleteDirectConnectGatewayAssociationProposal']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OvertureService.DeleteDirectConnectGatewayAssociationProposal']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OvertureService.DeleteDirectConnectGatewayAssociationProposal']['post']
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
      getPostXAmzTargetOvertureServiceDeleteDirectConnectGatewayAssociationProposalMutationOptions<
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

export function getPostXAmzTargetOvertureServiceDeleteInterconnectMutationKey() {
  return [
    '#X-Amz-Target=OvertureService.DeleteInterconnect',
    '/#X-Amz-Target=OvertureService.DeleteInterconnect',
    'POST',
  ] as const
}

export function getPostXAmzTargetOvertureServiceDeleteInterconnectMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OvertureService.DeleteInterconnect']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=OvertureService.DeleteInterconnect']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=OvertureService.DeleteInterconnect']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OvertureService.DeleteInterconnect']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOvertureServiceDeleteInterconnectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=OvertureService.DeleteInterconnect'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOvertureServiceDeleteInterconnect<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OvertureService.DeleteInterconnect']['post']>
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
                (typeof client)['#X-Amz-Target=OvertureService.DeleteInterconnect']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OvertureService.DeleteInterconnect']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OvertureService.DeleteInterconnect']['post']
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
    const mutationDefaults = getPostXAmzTargetOvertureServiceDeleteInterconnectMutationOptions<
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

export function getPostXAmzTargetOvertureServiceDeleteLagMutationKey() {
  return [
    '#X-Amz-Target=OvertureService.DeleteLag',
    '/#X-Amz-Target=OvertureService.DeleteLag',
    'POST',
  ] as const
}

export function getPostXAmzTargetOvertureServiceDeleteLagMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OvertureService.DeleteLag']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=OvertureService.DeleteLag']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=OvertureService.DeleteLag']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=OvertureService.DeleteLag']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOvertureServiceDeleteLagMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=OvertureService.DeleteLag'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOvertureServiceDeleteLag<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OvertureService.DeleteLag']['post']>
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
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=OvertureService.DeleteLag']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=OvertureService.DeleteLag']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OvertureService.DeleteLag']['post']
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
    const mutationDefaults = getPostXAmzTargetOvertureServiceDeleteLagMutationOptions<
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

export function getPostXAmzTargetOvertureServiceDeleteVirtualInterfaceMutationKey() {
  return [
    '#X-Amz-Target=OvertureService.DeleteVirtualInterface',
    '/#X-Amz-Target=OvertureService.DeleteVirtualInterface',
    'POST',
  ] as const
}

export function getPostXAmzTargetOvertureServiceDeleteVirtualInterfaceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OvertureService.DeleteVirtualInterface']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=OvertureService.DeleteVirtualInterface']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=OvertureService.DeleteVirtualInterface']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OvertureService.DeleteVirtualInterface']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOvertureServiceDeleteVirtualInterfaceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=OvertureService.DeleteVirtualInterface'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOvertureServiceDeleteVirtualInterface<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OvertureService.DeleteVirtualInterface']['post']>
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
                (typeof client)['#X-Amz-Target=OvertureService.DeleteVirtualInterface']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OvertureService.DeleteVirtualInterface']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OvertureService.DeleteVirtualInterface']['post']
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
    const mutationDefaults = getPostXAmzTargetOvertureServiceDeleteVirtualInterfaceMutationOptions<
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

export function getPostXAmzTargetOvertureServiceDescribeConnectionLoaMutationKey() {
  return [
    '#X-Amz-Target=OvertureService.DescribeConnectionLoa',
    '/#X-Amz-Target=OvertureService.DescribeConnectionLoa',
    'POST',
  ] as const
}

export function getPostXAmzTargetOvertureServiceDescribeConnectionLoaMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OvertureService.DescribeConnectionLoa']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=OvertureService.DescribeConnectionLoa']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=OvertureService.DescribeConnectionLoa']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OvertureService.DescribeConnectionLoa']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOvertureServiceDescribeConnectionLoaMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=OvertureService.DescribeConnectionLoa'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOvertureServiceDescribeConnectionLoa<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OvertureService.DescribeConnectionLoa']['post']>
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
                (typeof client)['#X-Amz-Target=OvertureService.DescribeConnectionLoa']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OvertureService.DescribeConnectionLoa']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OvertureService.DescribeConnectionLoa']['post']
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
    const mutationDefaults = getPostXAmzTargetOvertureServiceDescribeConnectionLoaMutationOptions<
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

export function getPostXAmzTargetOvertureServiceDescribeConnectionsMutationKey() {
  return [
    '#X-Amz-Target=OvertureService.DescribeConnections',
    '/#X-Amz-Target=OvertureService.DescribeConnections',
    'POST',
  ] as const
}

export function getPostXAmzTargetOvertureServiceDescribeConnectionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OvertureService.DescribeConnections']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=OvertureService.DescribeConnections']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=OvertureService.DescribeConnections']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OvertureService.DescribeConnections']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOvertureServiceDescribeConnectionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=OvertureService.DescribeConnections'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOvertureServiceDescribeConnections<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OvertureService.DescribeConnections']['post']>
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
                (typeof client)['#X-Amz-Target=OvertureService.DescribeConnections']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OvertureService.DescribeConnections']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OvertureService.DescribeConnections']['post']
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
    const mutationDefaults = getPostXAmzTargetOvertureServiceDescribeConnectionsMutationOptions<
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

export function getPostXAmzTargetOvertureServiceDescribeConnectionsOnInterconnectMutationKey() {
  return [
    '#X-Amz-Target=OvertureService.DescribeConnectionsOnInterconnect',
    '/#X-Amz-Target=OvertureService.DescribeConnectionsOnInterconnect',
    'POST',
  ] as const
}

export function getPostXAmzTargetOvertureServiceDescribeConnectionsOnInterconnectMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=OvertureService.DescribeConnectionsOnInterconnect']['post']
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
          (typeof client)['#X-Amz-Target=OvertureService.DescribeConnectionsOnInterconnect']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=OvertureService.DescribeConnectionsOnInterconnect']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OvertureService.DescribeConnectionsOnInterconnect']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOvertureServiceDescribeConnectionsOnInterconnectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=OvertureService.DescribeConnectionsOnInterconnect'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOvertureServiceDescribeConnectionsOnInterconnect<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=OvertureService.DescribeConnectionsOnInterconnect']['post']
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
                (typeof client)['#X-Amz-Target=OvertureService.DescribeConnectionsOnInterconnect']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OvertureService.DescribeConnectionsOnInterconnect']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OvertureService.DescribeConnectionsOnInterconnect']['post']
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
      getPostXAmzTargetOvertureServiceDescribeConnectionsOnInterconnectMutationOptions<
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

export function getPostXAmzTargetOvertureServiceDescribeCustomerMetadataMutationKey() {
  return [
    '#X-Amz-Target=OvertureService.DescribeCustomerMetadata',
    '/#X-Amz-Target=OvertureService.DescribeCustomerMetadata',
    'POST',
  ] as const
}

export function getPostXAmzTargetOvertureServiceDescribeCustomerMetadataMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OvertureService.DescribeCustomerMetadata']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=OvertureService.DescribeCustomerMetadata']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        (typeof client)['#X-Amz-Target=OvertureService.DescribeCustomerMetadata']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OvertureService.DescribeCustomerMetadata']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOvertureServiceDescribeCustomerMetadataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=OvertureService.DescribeCustomerMetadata'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOvertureServiceDescribeCustomerMetadata<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OvertureService.DescribeCustomerMetadata']['post']>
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
                (typeof client)['#X-Amz-Target=OvertureService.DescribeCustomerMetadata']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              (typeof client)['#X-Amz-Target=OvertureService.DescribeCustomerMetadata']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OvertureService.DescribeCustomerMetadata']['post']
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
      getPostXAmzTargetOvertureServiceDescribeCustomerMetadataMutationOptions<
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

export function getPostXAmzTargetOvertureServiceDescribeDirectConnectGatewayAssociationProposalsMutationKey() {
  return [
    '#X-Amz-Target=OvertureService.DescribeDirectConnectGatewayAssociationProposals',
    '/#X-Amz-Target=OvertureService.DescribeDirectConnectGatewayAssociationProposals',
    'POST',
  ] as const
}

export function getPostXAmzTargetOvertureServiceDescribeDirectConnectGatewayAssociationProposalsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=OvertureService.DescribeDirectConnectGatewayAssociationProposals']['post']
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
          (typeof client)['#X-Amz-Target=OvertureService.DescribeDirectConnectGatewayAssociationProposals']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=OvertureService.DescribeDirectConnectGatewayAssociationProposals']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OvertureService.DescribeDirectConnectGatewayAssociationProposals']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetOvertureServiceDescribeDirectConnectGatewayAssociationProposalsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=OvertureService.DescribeDirectConnectGatewayAssociationProposals'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOvertureServiceDescribeDirectConnectGatewayAssociationProposals<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=OvertureService.DescribeDirectConnectGatewayAssociationProposals']['post']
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
                (typeof client)['#X-Amz-Target=OvertureService.DescribeDirectConnectGatewayAssociationProposals']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OvertureService.DescribeDirectConnectGatewayAssociationProposals']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OvertureService.DescribeDirectConnectGatewayAssociationProposals']['post']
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
      getPostXAmzTargetOvertureServiceDescribeDirectConnectGatewayAssociationProposalsMutationOptions<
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

export function getPostXAmzTargetOvertureServiceDescribeDirectConnectGatewayAssociationsMutationKey() {
  return [
    '#X-Amz-Target=OvertureService.DescribeDirectConnectGatewayAssociations',
    '/#X-Amz-Target=OvertureService.DescribeDirectConnectGatewayAssociations',
    'POST',
  ] as const
}

export function getPostXAmzTargetOvertureServiceDescribeDirectConnectGatewayAssociationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=OvertureService.DescribeDirectConnectGatewayAssociations']['post']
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
          (typeof client)['#X-Amz-Target=OvertureService.DescribeDirectConnectGatewayAssociations']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=OvertureService.DescribeDirectConnectGatewayAssociations']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OvertureService.DescribeDirectConnectGatewayAssociations']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetOvertureServiceDescribeDirectConnectGatewayAssociationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=OvertureService.DescribeDirectConnectGatewayAssociations'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOvertureServiceDescribeDirectConnectGatewayAssociations<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=OvertureService.DescribeDirectConnectGatewayAssociations']['post']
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
                (typeof client)['#X-Amz-Target=OvertureService.DescribeDirectConnectGatewayAssociations']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OvertureService.DescribeDirectConnectGatewayAssociations']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OvertureService.DescribeDirectConnectGatewayAssociations']['post']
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
      getPostXAmzTargetOvertureServiceDescribeDirectConnectGatewayAssociationsMutationOptions<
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

export function getPostXAmzTargetOvertureServiceDescribeDirectConnectGatewayAttachmentsMutationKey() {
  return [
    '#X-Amz-Target=OvertureService.DescribeDirectConnectGatewayAttachments',
    '/#X-Amz-Target=OvertureService.DescribeDirectConnectGatewayAttachments',
    'POST',
  ] as const
}

export function getPostXAmzTargetOvertureServiceDescribeDirectConnectGatewayAttachmentsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=OvertureService.DescribeDirectConnectGatewayAttachments']['post']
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
          (typeof client)['#X-Amz-Target=OvertureService.DescribeDirectConnectGatewayAttachments']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=OvertureService.DescribeDirectConnectGatewayAttachments']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OvertureService.DescribeDirectConnectGatewayAttachments']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetOvertureServiceDescribeDirectConnectGatewayAttachmentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=OvertureService.DescribeDirectConnectGatewayAttachments'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOvertureServiceDescribeDirectConnectGatewayAttachments<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=OvertureService.DescribeDirectConnectGatewayAttachments']['post']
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
                (typeof client)['#X-Amz-Target=OvertureService.DescribeDirectConnectGatewayAttachments']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OvertureService.DescribeDirectConnectGatewayAttachments']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OvertureService.DescribeDirectConnectGatewayAttachments']['post']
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
      getPostXAmzTargetOvertureServiceDescribeDirectConnectGatewayAttachmentsMutationOptions<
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

export function getPostXAmzTargetOvertureServiceDescribeDirectConnectGatewaysMutationKey() {
  return [
    '#X-Amz-Target=OvertureService.DescribeDirectConnectGateways',
    '/#X-Amz-Target=OvertureService.DescribeDirectConnectGateways',
    'POST',
  ] as const
}

export function getPostXAmzTargetOvertureServiceDescribeDirectConnectGatewaysMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=OvertureService.DescribeDirectConnectGateways']['post']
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
          (typeof client)['#X-Amz-Target=OvertureService.DescribeDirectConnectGateways']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=OvertureService.DescribeDirectConnectGateways']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OvertureService.DescribeDirectConnectGateways']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOvertureServiceDescribeDirectConnectGatewaysMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=OvertureService.DescribeDirectConnectGateways'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOvertureServiceDescribeDirectConnectGateways<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=OvertureService.DescribeDirectConnectGateways']['post']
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
                (typeof client)['#X-Amz-Target=OvertureService.DescribeDirectConnectGateways']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OvertureService.DescribeDirectConnectGateways']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OvertureService.DescribeDirectConnectGateways']['post']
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
      getPostXAmzTargetOvertureServiceDescribeDirectConnectGatewaysMutationOptions<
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

export function getPostXAmzTargetOvertureServiceDescribeHostedConnectionsMutationKey() {
  return [
    '#X-Amz-Target=OvertureService.DescribeHostedConnections',
    '/#X-Amz-Target=OvertureService.DescribeHostedConnections',
    'POST',
  ] as const
}

export function getPostXAmzTargetOvertureServiceDescribeHostedConnectionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OvertureService.DescribeHostedConnections']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=OvertureService.DescribeHostedConnections']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=OvertureService.DescribeHostedConnections']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OvertureService.DescribeHostedConnections']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOvertureServiceDescribeHostedConnectionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=OvertureService.DescribeHostedConnections'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOvertureServiceDescribeHostedConnections<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OvertureService.DescribeHostedConnections']['post']>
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
                (typeof client)['#X-Amz-Target=OvertureService.DescribeHostedConnections']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OvertureService.DescribeHostedConnections']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OvertureService.DescribeHostedConnections']['post']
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
      getPostXAmzTargetOvertureServiceDescribeHostedConnectionsMutationOptions<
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

export function getPostXAmzTargetOvertureServiceDescribeInterconnectLoaMutationKey() {
  return [
    '#X-Amz-Target=OvertureService.DescribeInterconnectLoa',
    '/#X-Amz-Target=OvertureService.DescribeInterconnectLoa',
    'POST',
  ] as const
}

export function getPostXAmzTargetOvertureServiceDescribeInterconnectLoaMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OvertureService.DescribeInterconnectLoa']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=OvertureService.DescribeInterconnectLoa']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=OvertureService.DescribeInterconnectLoa']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OvertureService.DescribeInterconnectLoa']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOvertureServiceDescribeInterconnectLoaMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=OvertureService.DescribeInterconnectLoa'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOvertureServiceDescribeInterconnectLoa<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OvertureService.DescribeInterconnectLoa']['post']>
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
                (typeof client)['#X-Amz-Target=OvertureService.DescribeInterconnectLoa']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OvertureService.DescribeInterconnectLoa']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OvertureService.DescribeInterconnectLoa']['post']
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
    const mutationDefaults = getPostXAmzTargetOvertureServiceDescribeInterconnectLoaMutationOptions<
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

export function getPostXAmzTargetOvertureServiceDescribeInterconnectsMutationKey() {
  return [
    '#X-Amz-Target=OvertureService.DescribeInterconnects',
    '/#X-Amz-Target=OvertureService.DescribeInterconnects',
    'POST',
  ] as const
}

export function getPostXAmzTargetOvertureServiceDescribeInterconnectsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OvertureService.DescribeInterconnects']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=OvertureService.DescribeInterconnects']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=OvertureService.DescribeInterconnects']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OvertureService.DescribeInterconnects']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOvertureServiceDescribeInterconnectsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=OvertureService.DescribeInterconnects'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOvertureServiceDescribeInterconnects<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OvertureService.DescribeInterconnects']['post']>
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
                (typeof client)['#X-Amz-Target=OvertureService.DescribeInterconnects']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OvertureService.DescribeInterconnects']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OvertureService.DescribeInterconnects']['post']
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
    const mutationDefaults = getPostXAmzTargetOvertureServiceDescribeInterconnectsMutationOptions<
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

export function getPostXAmzTargetOvertureServiceDescribeLagsMutationKey() {
  return [
    '#X-Amz-Target=OvertureService.DescribeLags',
    '/#X-Amz-Target=OvertureService.DescribeLags',
    'POST',
  ] as const
}

export function getPostXAmzTargetOvertureServiceDescribeLagsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OvertureService.DescribeLags']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=OvertureService.DescribeLags']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=OvertureService.DescribeLags']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=OvertureService.DescribeLags']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOvertureServiceDescribeLagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=OvertureService.DescribeLags'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOvertureServiceDescribeLags<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OvertureService.DescribeLags']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=OvertureService.DescribeLags']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OvertureService.DescribeLags']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OvertureService.DescribeLags']['post']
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
    const mutationDefaults = getPostXAmzTargetOvertureServiceDescribeLagsMutationOptions<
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

export function getPostXAmzTargetOvertureServiceDescribeLoaMutationKey() {
  return [
    '#X-Amz-Target=OvertureService.DescribeLoa',
    '/#X-Amz-Target=OvertureService.DescribeLoa',
    'POST',
  ] as const
}

export function getPostXAmzTargetOvertureServiceDescribeLoaMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OvertureService.DescribeLoa']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=OvertureService.DescribeLoa']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=OvertureService.DescribeLoa']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=OvertureService.DescribeLoa']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOvertureServiceDescribeLoaMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=OvertureService.DescribeLoa'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOvertureServiceDescribeLoa<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OvertureService.DescribeLoa']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=OvertureService.DescribeLoa']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OvertureService.DescribeLoa']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OvertureService.DescribeLoa']['post']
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
    const mutationDefaults = getPostXAmzTargetOvertureServiceDescribeLoaMutationOptions<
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

export function getPostXAmzTargetOvertureServiceDescribeLocationsMutationKey() {
  return [
    '#X-Amz-Target=OvertureService.DescribeLocations',
    '/#X-Amz-Target=OvertureService.DescribeLocations',
    'POST',
  ] as const
}

export function getPostXAmzTargetOvertureServiceDescribeLocationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OvertureService.DescribeLocations']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=OvertureService.DescribeLocations']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        (typeof client)['#X-Amz-Target=OvertureService.DescribeLocations']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OvertureService.DescribeLocations']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOvertureServiceDescribeLocationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=OvertureService.DescribeLocations'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOvertureServiceDescribeLocations<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OvertureService.DescribeLocations']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=OvertureService.DescribeLocations']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              (typeof client)['#X-Amz-Target=OvertureService.DescribeLocations']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OvertureService.DescribeLocations']['post']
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
    const mutationDefaults = getPostXAmzTargetOvertureServiceDescribeLocationsMutationOptions<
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

export function getPostXAmzTargetOvertureServiceDescribeRouterConfigurationMutationKey() {
  return [
    '#X-Amz-Target=OvertureService.DescribeRouterConfiguration',
    '/#X-Amz-Target=OvertureService.DescribeRouterConfiguration',
    'POST',
  ] as const
}

export function getPostXAmzTargetOvertureServiceDescribeRouterConfigurationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=OvertureService.DescribeRouterConfiguration']['post']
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
          (typeof client)['#X-Amz-Target=OvertureService.DescribeRouterConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=OvertureService.DescribeRouterConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OvertureService.DescribeRouterConfiguration']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOvertureServiceDescribeRouterConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=OvertureService.DescribeRouterConfiguration'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOvertureServiceDescribeRouterConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=OvertureService.DescribeRouterConfiguration']['post']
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
                (typeof client)['#X-Amz-Target=OvertureService.DescribeRouterConfiguration']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OvertureService.DescribeRouterConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OvertureService.DescribeRouterConfiguration']['post']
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
      getPostXAmzTargetOvertureServiceDescribeRouterConfigurationMutationOptions<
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

export function getPostXAmzTargetOvertureServiceDescribeTagsMutationKey() {
  return [
    '#X-Amz-Target=OvertureService.DescribeTags',
    '/#X-Amz-Target=OvertureService.DescribeTags',
    'POST',
  ] as const
}

export function getPostXAmzTargetOvertureServiceDescribeTagsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OvertureService.DescribeTags']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=OvertureService.DescribeTags']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=OvertureService.DescribeTags']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=OvertureService.DescribeTags']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOvertureServiceDescribeTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=OvertureService.DescribeTags'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOvertureServiceDescribeTags<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OvertureService.DescribeTags']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=OvertureService.DescribeTags']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OvertureService.DescribeTags']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OvertureService.DescribeTags']['post']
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
    const mutationDefaults = getPostXAmzTargetOvertureServiceDescribeTagsMutationOptions<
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

export function getPostXAmzTargetOvertureServiceDescribeVirtualGatewaysMutationKey() {
  return [
    '#X-Amz-Target=OvertureService.DescribeVirtualGateways',
    '/#X-Amz-Target=OvertureService.DescribeVirtualGateways',
    'POST',
  ] as const
}

export function getPostXAmzTargetOvertureServiceDescribeVirtualGatewaysMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OvertureService.DescribeVirtualGateways']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=OvertureService.DescribeVirtualGateways']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        (typeof client)['#X-Amz-Target=OvertureService.DescribeVirtualGateways']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OvertureService.DescribeVirtualGateways']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOvertureServiceDescribeVirtualGatewaysMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=OvertureService.DescribeVirtualGateways'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOvertureServiceDescribeVirtualGateways<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OvertureService.DescribeVirtualGateways']['post']>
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
                (typeof client)['#X-Amz-Target=OvertureService.DescribeVirtualGateways']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              (typeof client)['#X-Amz-Target=OvertureService.DescribeVirtualGateways']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OvertureService.DescribeVirtualGateways']['post']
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
    const mutationDefaults = getPostXAmzTargetOvertureServiceDescribeVirtualGatewaysMutationOptions<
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

export function getPostXAmzTargetOvertureServiceDescribeVirtualInterfacesMutationKey() {
  return [
    '#X-Amz-Target=OvertureService.DescribeVirtualInterfaces',
    '/#X-Amz-Target=OvertureService.DescribeVirtualInterfaces',
    'POST',
  ] as const
}

export function getPostXAmzTargetOvertureServiceDescribeVirtualInterfacesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OvertureService.DescribeVirtualInterfaces']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=OvertureService.DescribeVirtualInterfaces']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=OvertureService.DescribeVirtualInterfaces']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OvertureService.DescribeVirtualInterfaces']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOvertureServiceDescribeVirtualInterfacesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=OvertureService.DescribeVirtualInterfaces'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOvertureServiceDescribeVirtualInterfaces<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OvertureService.DescribeVirtualInterfaces']['post']>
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
                (typeof client)['#X-Amz-Target=OvertureService.DescribeVirtualInterfaces']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OvertureService.DescribeVirtualInterfaces']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OvertureService.DescribeVirtualInterfaces']['post']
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
      getPostXAmzTargetOvertureServiceDescribeVirtualInterfacesMutationOptions<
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

export function getPostXAmzTargetOvertureServiceDisassociateConnectionFromLagMutationKey() {
  return [
    '#X-Amz-Target=OvertureService.DisassociateConnectionFromLag',
    '/#X-Amz-Target=OvertureService.DisassociateConnectionFromLag',
    'POST',
  ] as const
}

export function getPostXAmzTargetOvertureServiceDisassociateConnectionFromLagMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=OvertureService.DisassociateConnectionFromLag']['post']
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
          (typeof client)['#X-Amz-Target=OvertureService.DisassociateConnectionFromLag']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=OvertureService.DisassociateConnectionFromLag']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OvertureService.DisassociateConnectionFromLag']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOvertureServiceDisassociateConnectionFromLagMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=OvertureService.DisassociateConnectionFromLag'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOvertureServiceDisassociateConnectionFromLag<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=OvertureService.DisassociateConnectionFromLag']['post']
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
                (typeof client)['#X-Amz-Target=OvertureService.DisassociateConnectionFromLag']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OvertureService.DisassociateConnectionFromLag']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OvertureService.DisassociateConnectionFromLag']['post']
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
      getPostXAmzTargetOvertureServiceDisassociateConnectionFromLagMutationOptions<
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

export function getPostXAmzTargetOvertureServiceDisassociateMacSecKeyMutationKey() {
  return [
    '#X-Amz-Target=OvertureService.DisassociateMacSecKey',
    '/#X-Amz-Target=OvertureService.DisassociateMacSecKey',
    'POST',
  ] as const
}

export function getPostXAmzTargetOvertureServiceDisassociateMacSecKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OvertureService.DisassociateMacSecKey']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=OvertureService.DisassociateMacSecKey']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=OvertureService.DisassociateMacSecKey']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OvertureService.DisassociateMacSecKey']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOvertureServiceDisassociateMacSecKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=OvertureService.DisassociateMacSecKey'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOvertureServiceDisassociateMacSecKey<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OvertureService.DisassociateMacSecKey']['post']>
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
                (typeof client)['#X-Amz-Target=OvertureService.DisassociateMacSecKey']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OvertureService.DisassociateMacSecKey']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OvertureService.DisassociateMacSecKey']['post']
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
    const mutationDefaults = getPostXAmzTargetOvertureServiceDisassociateMacSecKeyMutationOptions<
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

export function getPostXAmzTargetOvertureServiceListVirtualInterfaceTestHistoryMutationKey() {
  return [
    '#X-Amz-Target=OvertureService.ListVirtualInterfaceTestHistory',
    '/#X-Amz-Target=OvertureService.ListVirtualInterfaceTestHistory',
    'POST',
  ] as const
}

export function getPostXAmzTargetOvertureServiceListVirtualInterfaceTestHistoryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=OvertureService.ListVirtualInterfaceTestHistory']['post']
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
          (typeof client)['#X-Amz-Target=OvertureService.ListVirtualInterfaceTestHistory']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=OvertureService.ListVirtualInterfaceTestHistory']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OvertureService.ListVirtualInterfaceTestHistory']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOvertureServiceListVirtualInterfaceTestHistoryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=OvertureService.ListVirtualInterfaceTestHistory'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOvertureServiceListVirtualInterfaceTestHistory<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=OvertureService.ListVirtualInterfaceTestHistory']['post']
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
                (typeof client)['#X-Amz-Target=OvertureService.ListVirtualInterfaceTestHistory']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OvertureService.ListVirtualInterfaceTestHistory']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OvertureService.ListVirtualInterfaceTestHistory']['post']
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
      getPostXAmzTargetOvertureServiceListVirtualInterfaceTestHistoryMutationOptions<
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

export function getPostXAmzTargetOvertureServiceStartBgpFailoverTestMutationKey() {
  return [
    '#X-Amz-Target=OvertureService.StartBgpFailoverTest',
    '/#X-Amz-Target=OvertureService.StartBgpFailoverTest',
    'POST',
  ] as const
}

export function getPostXAmzTargetOvertureServiceStartBgpFailoverTestMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OvertureService.StartBgpFailoverTest']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=OvertureService.StartBgpFailoverTest']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=OvertureService.StartBgpFailoverTest']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OvertureService.StartBgpFailoverTest']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOvertureServiceStartBgpFailoverTestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=OvertureService.StartBgpFailoverTest'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOvertureServiceStartBgpFailoverTest<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OvertureService.StartBgpFailoverTest']['post']>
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
                (typeof client)['#X-Amz-Target=OvertureService.StartBgpFailoverTest']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OvertureService.StartBgpFailoverTest']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OvertureService.StartBgpFailoverTest']['post']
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
    const mutationDefaults = getPostXAmzTargetOvertureServiceStartBgpFailoverTestMutationOptions<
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

export function getPostXAmzTargetOvertureServiceStopBgpFailoverTestMutationKey() {
  return [
    '#X-Amz-Target=OvertureService.StopBgpFailoverTest',
    '/#X-Amz-Target=OvertureService.StopBgpFailoverTest',
    'POST',
  ] as const
}

export function getPostXAmzTargetOvertureServiceStopBgpFailoverTestMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OvertureService.StopBgpFailoverTest']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=OvertureService.StopBgpFailoverTest']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=OvertureService.StopBgpFailoverTest']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OvertureService.StopBgpFailoverTest']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOvertureServiceStopBgpFailoverTestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=OvertureService.StopBgpFailoverTest'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOvertureServiceStopBgpFailoverTest<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OvertureService.StopBgpFailoverTest']['post']>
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
                (typeof client)['#X-Amz-Target=OvertureService.StopBgpFailoverTest']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OvertureService.StopBgpFailoverTest']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OvertureService.StopBgpFailoverTest']['post']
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
    const mutationDefaults = getPostXAmzTargetOvertureServiceStopBgpFailoverTestMutationOptions<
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

export function getPostXAmzTargetOvertureServiceTagResourceMutationKey() {
  return [
    '#X-Amz-Target=OvertureService.TagResource',
    '/#X-Amz-Target=OvertureService.TagResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetOvertureServiceTagResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OvertureService.TagResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=OvertureService.TagResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=OvertureService.TagResource']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=OvertureService.TagResource']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOvertureServiceTagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=OvertureService.TagResource'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOvertureServiceTagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OvertureService.TagResource']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=OvertureService.TagResource']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OvertureService.TagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OvertureService.TagResource']['post']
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
    const mutationDefaults = getPostXAmzTargetOvertureServiceTagResourceMutationOptions<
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

export function getPostXAmzTargetOvertureServiceUntagResourceMutationKey() {
  return [
    '#X-Amz-Target=OvertureService.UntagResource',
    '/#X-Amz-Target=OvertureService.UntagResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetOvertureServiceUntagResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OvertureService.UntagResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=OvertureService.UntagResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=OvertureService.UntagResource']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=OvertureService.UntagResource']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOvertureServiceUntagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=OvertureService.UntagResource'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOvertureServiceUntagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OvertureService.UntagResource']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=OvertureService.UntagResource']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OvertureService.UntagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OvertureService.UntagResource']['post']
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
    const mutationDefaults = getPostXAmzTargetOvertureServiceUntagResourceMutationOptions<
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

export function getPostXAmzTargetOvertureServiceUpdateConnectionMutationKey() {
  return [
    '#X-Amz-Target=OvertureService.UpdateConnection',
    '/#X-Amz-Target=OvertureService.UpdateConnection',
    'POST',
  ] as const
}

export function getPostXAmzTargetOvertureServiceUpdateConnectionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OvertureService.UpdateConnection']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=OvertureService.UpdateConnection']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=OvertureService.UpdateConnection']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OvertureService.UpdateConnection']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOvertureServiceUpdateConnectionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=OvertureService.UpdateConnection'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOvertureServiceUpdateConnection<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OvertureService.UpdateConnection']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=OvertureService.UpdateConnection']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OvertureService.UpdateConnection']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OvertureService.UpdateConnection']['post']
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
    const mutationDefaults = getPostXAmzTargetOvertureServiceUpdateConnectionMutationOptions<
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

export function getPostXAmzTargetOvertureServiceUpdateDirectConnectGatewayMutationKey() {
  return [
    '#X-Amz-Target=OvertureService.UpdateDirectConnectGateway',
    '/#X-Amz-Target=OvertureService.UpdateDirectConnectGateway',
    'POST',
  ] as const
}

export function getPostXAmzTargetOvertureServiceUpdateDirectConnectGatewayMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=OvertureService.UpdateDirectConnectGateway']['post']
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
          (typeof client)['#X-Amz-Target=OvertureService.UpdateDirectConnectGateway']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=OvertureService.UpdateDirectConnectGateway']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OvertureService.UpdateDirectConnectGateway']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOvertureServiceUpdateDirectConnectGatewayMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=OvertureService.UpdateDirectConnectGateway'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOvertureServiceUpdateDirectConnectGateway<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=OvertureService.UpdateDirectConnectGateway']['post']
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
                (typeof client)['#X-Amz-Target=OvertureService.UpdateDirectConnectGateway']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OvertureService.UpdateDirectConnectGateway']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OvertureService.UpdateDirectConnectGateway']['post']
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
      getPostXAmzTargetOvertureServiceUpdateDirectConnectGatewayMutationOptions<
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

export function getPostXAmzTargetOvertureServiceUpdateDirectConnectGatewayAssociationMutationKey() {
  return [
    '#X-Amz-Target=OvertureService.UpdateDirectConnectGatewayAssociation',
    '/#X-Amz-Target=OvertureService.UpdateDirectConnectGatewayAssociation',
    'POST',
  ] as const
}

export function getPostXAmzTargetOvertureServiceUpdateDirectConnectGatewayAssociationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=OvertureService.UpdateDirectConnectGatewayAssociation']['post']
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
          (typeof client)['#X-Amz-Target=OvertureService.UpdateDirectConnectGatewayAssociation']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=OvertureService.UpdateDirectConnectGatewayAssociation']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OvertureService.UpdateDirectConnectGatewayAssociation']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOvertureServiceUpdateDirectConnectGatewayAssociationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=OvertureService.UpdateDirectConnectGatewayAssociation'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOvertureServiceUpdateDirectConnectGatewayAssociation<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=OvertureService.UpdateDirectConnectGatewayAssociation']['post']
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
                (typeof client)['#X-Amz-Target=OvertureService.UpdateDirectConnectGatewayAssociation']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OvertureService.UpdateDirectConnectGatewayAssociation']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OvertureService.UpdateDirectConnectGatewayAssociation']['post']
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
      getPostXAmzTargetOvertureServiceUpdateDirectConnectGatewayAssociationMutationOptions<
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

export function getPostXAmzTargetOvertureServiceUpdateLagMutationKey() {
  return [
    '#X-Amz-Target=OvertureService.UpdateLag',
    '/#X-Amz-Target=OvertureService.UpdateLag',
    'POST',
  ] as const
}

export function getPostXAmzTargetOvertureServiceUpdateLagMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OvertureService.UpdateLag']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=OvertureService.UpdateLag']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=OvertureService.UpdateLag']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=OvertureService.UpdateLag']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOvertureServiceUpdateLagMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=OvertureService.UpdateLag'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOvertureServiceUpdateLag<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=OvertureService.UpdateLag']['post']>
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
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=OvertureService.UpdateLag']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=OvertureService.UpdateLag']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OvertureService.UpdateLag']['post']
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
    const mutationDefaults = getPostXAmzTargetOvertureServiceUpdateLagMutationOptions<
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

export function getPostXAmzTargetOvertureServiceUpdateVirtualInterfaceAttributesMutationKey() {
  return [
    '#X-Amz-Target=OvertureService.UpdateVirtualInterfaceAttributes',
    '/#X-Amz-Target=OvertureService.UpdateVirtualInterfaceAttributes',
    'POST',
  ] as const
}

export function getPostXAmzTargetOvertureServiceUpdateVirtualInterfaceAttributesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=OvertureService.UpdateVirtualInterfaceAttributes']['post']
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
          (typeof client)['#X-Amz-Target=OvertureService.UpdateVirtualInterfaceAttributes']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=OvertureService.UpdateVirtualInterfaceAttributes']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=OvertureService.UpdateVirtualInterfaceAttributes']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetOvertureServiceUpdateVirtualInterfaceAttributesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=OvertureService.UpdateVirtualInterfaceAttributes'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetOvertureServiceUpdateVirtualInterfaceAttributes<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=OvertureService.UpdateVirtualInterfaceAttributes']['post']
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
                (typeof client)['#X-Amz-Target=OvertureService.UpdateVirtualInterfaceAttributes']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=OvertureService.UpdateVirtualInterfaceAttributes']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=OvertureService.UpdateVirtualInterfaceAttributes']['post']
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
      getPostXAmzTargetOvertureServiceUpdateVirtualInterfaceAttributesMutationOptions<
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
