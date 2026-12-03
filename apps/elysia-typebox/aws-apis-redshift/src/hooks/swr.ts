import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getActionAcceptReservedNodeExchangeKey() {
  return ['#Action=AcceptReservedNodeExchange'] as const
}

export function getActionAddPartnerKey() {
  return ['#Action=AddPartner'] as const
}

export function getActionAssociateDataShareConsumerKey() {
  return ['#Action=AssociateDataShareConsumer'] as const
}

export function getActionAuthorizeClusterSecurityGroupIngressKey() {
  return ['#Action=AuthorizeClusterSecurityGroupIngress'] as const
}

export function getActionAuthorizeDataShareKey() {
  return ['#Action=AuthorizeDataShare'] as const
}

export function getActionAuthorizeEndpointAccessKey() {
  return ['#Action=AuthorizeEndpointAccess'] as const
}

export function getActionAuthorizeSnapshotAccessKey() {
  return ['#Action=AuthorizeSnapshotAccess'] as const
}

export function getActionBatchDeleteClusterSnapshotsKey() {
  return ['#Action=BatchDeleteClusterSnapshots'] as const
}

export function getActionBatchModifyClusterSnapshotsKey() {
  return ['#Action=BatchModifyClusterSnapshots'] as const
}

export function getActionCancelResizeKey() {
  return ['#Action=CancelResize'] as const
}

export function getActionCopyClusterSnapshotKey() {
  return ['#Action=CopyClusterSnapshot'] as const
}

export function getActionCreateAuthenticationProfileKey() {
  return ['#Action=CreateAuthenticationProfile'] as const
}

export function getActionCreateClusterKey() {
  return ['#Action=CreateCluster'] as const
}

export function getActionCreateClusterParameterGroupKey() {
  return ['#Action=CreateClusterParameterGroup'] as const
}

export function getActionCreateClusterSecurityGroupKey() {
  return ['#Action=CreateClusterSecurityGroup'] as const
}

export function getActionCreateClusterSnapshotKey() {
  return ['#Action=CreateClusterSnapshot'] as const
}

export function getActionCreateClusterSubnetGroupKey() {
  return ['#Action=CreateClusterSubnetGroup'] as const
}

export function getActionCreateEndpointAccessKey() {
  return ['#Action=CreateEndpointAccess'] as const
}

export function getActionCreateEventSubscriptionKey() {
  return ['#Action=CreateEventSubscription'] as const
}

export function getActionCreateHsmClientCertificateKey() {
  return ['#Action=CreateHsmClientCertificate'] as const
}

export function getActionCreateHsmConfigurationKey() {
  return ['#Action=CreateHsmConfiguration'] as const
}

export function getActionCreateScheduledActionKey() {
  return ['#Action=CreateScheduledAction'] as const
}

export function getActionCreateSnapshotCopyGrantKey() {
  return ['#Action=CreateSnapshotCopyGrant'] as const
}

export function getActionCreateSnapshotScheduleKey() {
  return ['#Action=CreateSnapshotSchedule'] as const
}

export function getActionCreateTagsKey() {
  return ['#Action=CreateTags'] as const
}

export function getActionCreateUsageLimitKey() {
  return ['#Action=CreateUsageLimit'] as const
}

export function getActionDeauthorizeDataShareKey() {
  return ['#Action=DeauthorizeDataShare'] as const
}

export function getActionDeleteAuthenticationProfileKey() {
  return ['#Action=DeleteAuthenticationProfile'] as const
}

export function getActionDeleteClusterKey() {
  return ['#Action=DeleteCluster'] as const
}

export function getActionDeleteClusterParameterGroupKey() {
  return ['#Action=DeleteClusterParameterGroup'] as const
}

export function getActionDeleteClusterSecurityGroupKey() {
  return ['#Action=DeleteClusterSecurityGroup'] as const
}

export function getActionDeleteClusterSnapshotKey() {
  return ['#Action=DeleteClusterSnapshot'] as const
}

export function getActionDeleteClusterSubnetGroupKey() {
  return ['#Action=DeleteClusterSubnetGroup'] as const
}

export function getActionDeleteEndpointAccessKey() {
  return ['#Action=DeleteEndpointAccess'] as const
}

export function getActionDeleteEventSubscriptionKey() {
  return ['#Action=DeleteEventSubscription'] as const
}

export function getActionDeleteHsmClientCertificateKey() {
  return ['#Action=DeleteHsmClientCertificate'] as const
}

export function getActionDeleteHsmConfigurationKey() {
  return ['#Action=DeleteHsmConfiguration'] as const
}

export function getActionDeletePartnerKey() {
  return ['#Action=DeletePartner'] as const
}

export function getActionDeleteScheduledActionKey() {
  return ['#Action=DeleteScheduledAction'] as const
}

export function getActionDeleteSnapshotCopyGrantKey() {
  return ['#Action=DeleteSnapshotCopyGrant'] as const
}

export function getActionDeleteSnapshotScheduleKey() {
  return ['#Action=DeleteSnapshotSchedule'] as const
}

export function getActionDeleteTagsKey() {
  return ['#Action=DeleteTags'] as const
}

export function getActionDeleteUsageLimitKey() {
  return ['#Action=DeleteUsageLimit'] as const
}

export function getActionDescribeAccountAttributesKey() {
  return ['#Action=DescribeAccountAttributes'] as const
}

export function getActionDescribeAuthenticationProfilesKey() {
  return ['#Action=DescribeAuthenticationProfiles'] as const
}

export function getActionDescribeClusterDbRevisionsKey() {
  return ['#Action=DescribeClusterDbRevisions'] as const
}

export function getActionDescribeClusterParameterGroupsKey() {
  return ['#Action=DescribeClusterParameterGroups'] as const
}

export function getActionDescribeClusterParametersKey() {
  return ['#Action=DescribeClusterParameters'] as const
}

export function getActionDescribeClusterSecurityGroupsKey() {
  return ['#Action=DescribeClusterSecurityGroups'] as const
}

export function getActionDescribeClusterSnapshotsKey() {
  return ['#Action=DescribeClusterSnapshots'] as const
}

export function getActionDescribeClusterSubnetGroupsKey() {
  return ['#Action=DescribeClusterSubnetGroups'] as const
}

export function getActionDescribeClusterTracksKey() {
  return ['#Action=DescribeClusterTracks'] as const
}

export function getActionDescribeClusterVersionsKey() {
  return ['#Action=DescribeClusterVersions'] as const
}

export function getActionDescribeClustersKey() {
  return ['#Action=DescribeClusters'] as const
}

export function getActionDescribeDataSharesKey() {
  return ['#Action=DescribeDataShares'] as const
}

export function getActionDescribeDataSharesForConsumerKey() {
  return ['#Action=DescribeDataSharesForConsumer'] as const
}

export function getActionDescribeDataSharesForProducerKey() {
  return ['#Action=DescribeDataSharesForProducer'] as const
}

export function getActionDescribeDefaultClusterParametersKey() {
  return ['#Action=DescribeDefaultClusterParameters'] as const
}

export function getActionDescribeEndpointAccessKey() {
  return ['#Action=DescribeEndpointAccess'] as const
}

export function getActionDescribeEndpointAuthorizationKey() {
  return ['#Action=DescribeEndpointAuthorization'] as const
}

export function getActionDescribeEventCategoriesKey() {
  return ['#Action=DescribeEventCategories'] as const
}

export function getActionDescribeEventSubscriptionsKey() {
  return ['#Action=DescribeEventSubscriptions'] as const
}

export function getActionDescribeEventsKey() {
  return ['#Action=DescribeEvents'] as const
}

export function getActionDescribeHsmClientCertificatesKey() {
  return ['#Action=DescribeHsmClientCertificates'] as const
}

export function getActionDescribeHsmConfigurationsKey() {
  return ['#Action=DescribeHsmConfigurations'] as const
}

export function getActionDescribeLoggingStatusKey() {
  return ['#Action=DescribeLoggingStatus'] as const
}

export function getActionDescribeNodeConfigurationOptionsKey() {
  return ['#Action=DescribeNodeConfigurationOptions'] as const
}

export function getActionDescribeOrderableClusterOptionsKey() {
  return ['#Action=DescribeOrderableClusterOptions'] as const
}

export function getActionDescribePartnersKey() {
  return ['#Action=DescribePartners'] as const
}

export function getActionDescribeReservedNodeExchangeStatusKey() {
  return ['#Action=DescribeReservedNodeExchangeStatus'] as const
}

export function getActionDescribeReservedNodeOfferingsKey() {
  return ['#Action=DescribeReservedNodeOfferings'] as const
}

export function getActionDescribeReservedNodesKey() {
  return ['#Action=DescribeReservedNodes'] as const
}

export function getActionDescribeResizeKey() {
  return ['#Action=DescribeResize'] as const
}

export function getActionDescribeScheduledActionsKey() {
  return ['#Action=DescribeScheduledActions'] as const
}

export function getActionDescribeSnapshotCopyGrantsKey() {
  return ['#Action=DescribeSnapshotCopyGrants'] as const
}

export function getActionDescribeSnapshotSchedulesKey() {
  return ['#Action=DescribeSnapshotSchedules'] as const
}

export function getActionDescribeStorageKey() {
  return ['#Action=DescribeStorage'] as const
}

export function getActionDescribeTableRestoreStatusKey() {
  return ['#Action=DescribeTableRestoreStatus'] as const
}

export function getActionDescribeTagsKey() {
  return ['#Action=DescribeTags'] as const
}

export function getActionDescribeUsageLimitsKey() {
  return ['#Action=DescribeUsageLimits'] as const
}

export function getActionDisableLoggingKey() {
  return ['#Action=DisableLogging'] as const
}

export function getActionDisableSnapshotCopyKey() {
  return ['#Action=DisableSnapshotCopy'] as const
}

export function getActionDisassociateDataShareConsumerKey() {
  return ['#Action=DisassociateDataShareConsumer'] as const
}

export function getActionEnableLoggingKey() {
  return ['#Action=EnableLogging'] as const
}

export function getActionEnableSnapshotCopyKey() {
  return ['#Action=EnableSnapshotCopy'] as const
}

export function getActionGetClusterCredentialsKey() {
  return ['#Action=GetClusterCredentials'] as const
}

export function getActionGetClusterCredentialsWithIAMKey() {
  return ['#Action=GetClusterCredentialsWithIAM'] as const
}

export function getActionGetReservedNodeExchangeConfigurationOptionsKey() {
  return ['#Action=GetReservedNodeExchangeConfigurationOptions'] as const
}

export function getActionGetReservedNodeExchangeOfferingsKey() {
  return ['#Action=GetReservedNodeExchangeOfferings'] as const
}

export function getActionModifyAquaConfigurationKey() {
  return ['#Action=ModifyAquaConfiguration'] as const
}

export function getActionModifyAuthenticationProfileKey() {
  return ['#Action=ModifyAuthenticationProfile'] as const
}

export function getActionModifyClusterKey() {
  return ['#Action=ModifyCluster'] as const
}

export function getActionModifyClusterDbRevisionKey() {
  return ['#Action=ModifyClusterDbRevision'] as const
}

export function getActionModifyClusterIamRolesKey() {
  return ['#Action=ModifyClusterIamRoles'] as const
}

export function getActionModifyClusterMaintenanceKey() {
  return ['#Action=ModifyClusterMaintenance'] as const
}

export function getActionModifyClusterParameterGroupKey() {
  return ['#Action=ModifyClusterParameterGroup'] as const
}

export function getActionModifyClusterSnapshotKey() {
  return ['#Action=ModifyClusterSnapshot'] as const
}

export function getActionModifyClusterSnapshotScheduleKey() {
  return ['#Action=ModifyClusterSnapshotSchedule'] as const
}

export function getActionModifyClusterSubnetGroupKey() {
  return ['#Action=ModifyClusterSubnetGroup'] as const
}

export function getActionModifyEndpointAccessKey() {
  return ['#Action=ModifyEndpointAccess'] as const
}

export function getActionModifyEventSubscriptionKey() {
  return ['#Action=ModifyEventSubscription'] as const
}

export function getActionModifyScheduledActionKey() {
  return ['#Action=ModifyScheduledAction'] as const
}

export function getActionModifySnapshotCopyRetentionPeriodKey() {
  return ['#Action=ModifySnapshotCopyRetentionPeriod'] as const
}

export function getActionModifySnapshotScheduleKey() {
  return ['#Action=ModifySnapshotSchedule'] as const
}

export function getActionModifyUsageLimitKey() {
  return ['#Action=ModifyUsageLimit'] as const
}

export function getActionPauseClusterKey() {
  return ['#Action=PauseCluster'] as const
}

export function getActionPurchaseReservedNodeOfferingKey() {
  return ['#Action=PurchaseReservedNodeOffering'] as const
}

export function getActionRebootClusterKey() {
  return ['#Action=RebootCluster'] as const
}

export function getActionRejectDataShareKey() {
  return ['#Action=RejectDataShare'] as const
}

export function getActionResetClusterParameterGroupKey() {
  return ['#Action=ResetClusterParameterGroup'] as const
}

export function getActionResizeClusterKey() {
  return ['#Action=ResizeCluster'] as const
}

export function getActionRestoreFromClusterSnapshotKey() {
  return ['#Action=RestoreFromClusterSnapshot'] as const
}

export function getActionRestoreTableFromClusterSnapshotKey() {
  return ['#Action=RestoreTableFromClusterSnapshot'] as const
}

export function getActionResumeClusterKey() {
  return ['#Action=ResumeCluster'] as const
}

export function getActionRevokeClusterSecurityGroupIngressKey() {
  return ['#Action=RevokeClusterSecurityGroupIngress'] as const
}

export function getActionRevokeEndpointAccessKey() {
  return ['#Action=RevokeEndpointAccess'] as const
}

export function getActionRevokeSnapshotAccessKey() {
  return ['#Action=RevokeSnapshotAccess'] as const
}

export function getActionRotateEncryptionKeyKey() {
  return ['#Action=RotateEncryptionKey'] as const
}

export function getActionUpdatePartnerStatusKey() {
  return ['#Action=UpdatePartnerStatus'] as const
}

export function getGetActionAcceptReservedNodeExchangeKey(
  options: Parameters<(typeof client)['#Action=AcceptReservedNodeExchange']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=AcceptReservedNodeExchange',
    '/#Action=AcceptReservedNodeExchange',
    keyArgs,
  ] as const
}

export function useGetActionAcceptReservedNodeExchange<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AcceptReservedNodeExchange']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=AcceptReservedNodeExchange']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=AcceptReservedNodeExchange']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionAcceptReservedNodeExchangeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=AcceptReservedNodeExchange']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=AcceptReservedNodeExchange'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionAcceptReservedNodeExchange<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AcceptReservedNodeExchange']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=AcceptReservedNodeExchange']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=AcceptReservedNodeExchange']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionAcceptReservedNodeExchangeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=AcceptReservedNodeExchange']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=AcceptReservedNodeExchange'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionAcceptReservedNodeExchangeKey() {
  return [
    '#Action=AcceptReservedNodeExchange',
    '/#Action=AcceptReservedNodeExchange',
    'POST',
  ] as const
}

export function usePostActionAcceptReservedNodeExchange<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AcceptReservedNodeExchange']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=AcceptReservedNodeExchange']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=AcceptReservedNodeExchange']['post']>[0]
      options: Parameters<(typeof client)['#Action=AcceptReservedNodeExchange']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionAcceptReservedNodeExchangeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=AcceptReservedNodeExchange']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=AcceptReservedNodeExchange']['post']>[0]
        options: Parameters<(typeof client)['#Action=AcceptReservedNodeExchange']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=AcceptReservedNodeExchange']['post']>[0]
            options: Parameters<(typeof client)['#Action=AcceptReservedNodeExchange']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=AcceptReservedNodeExchange'].post(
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

export function getGetActionAddPartnerKey(
  options: Parameters<(typeof client)['#Action=AddPartner']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=AddPartner', '/#Action=AddPartner', keyArgs] as const
}

export function useGetActionAddPartner<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AddPartner']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=AddPartner']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=AddPartner']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionAddPartnerKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=AddPartner']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=AddPartner'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionAddPartner<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AddPartner']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=AddPartner']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=AddPartner']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionAddPartnerKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=AddPartner']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=AddPartner'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionAddPartnerKey() {
  return ['#Action=AddPartner', '/#Action=AddPartner', 'POST'] as const
}

export function usePostActionAddPartner<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AddPartner']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=AddPartner']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=AddPartner']['post']>[0]
      options: Parameters<(typeof client)['#Action=AddPartner']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionAddPartnerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=AddPartner']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=AddPartner']['post']>[0]
        options: Parameters<(typeof client)['#Action=AddPartner']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=AddPartner']['post']>[0]
            options: Parameters<(typeof client)['#Action=AddPartner']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=AddPartner'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetActionAssociateDataShareConsumerKey(
  options: Parameters<(typeof client)['#Action=AssociateDataShareConsumer']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=AssociateDataShareConsumer',
    '/#Action=AssociateDataShareConsumer',
    keyArgs,
  ] as const
}

export function useGetActionAssociateDataShareConsumer<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AssociateDataShareConsumer']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=AssociateDataShareConsumer']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=AssociateDataShareConsumer']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionAssociateDataShareConsumerKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=AssociateDataShareConsumer']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=AssociateDataShareConsumer'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionAssociateDataShareConsumer<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AssociateDataShareConsumer']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=AssociateDataShareConsumer']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=AssociateDataShareConsumer']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionAssociateDataShareConsumerKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=AssociateDataShareConsumer']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=AssociateDataShareConsumer'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionAssociateDataShareConsumerKey() {
  return [
    '#Action=AssociateDataShareConsumer',
    '/#Action=AssociateDataShareConsumer',
    'POST',
  ] as const
}

export function usePostActionAssociateDataShareConsumer<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AssociateDataShareConsumer']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=AssociateDataShareConsumer']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=AssociateDataShareConsumer']['post']>[0]
      options: Parameters<(typeof client)['#Action=AssociateDataShareConsumer']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionAssociateDataShareConsumerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=AssociateDataShareConsumer']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=AssociateDataShareConsumer']['post']>[0]
        options: Parameters<(typeof client)['#Action=AssociateDataShareConsumer']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=AssociateDataShareConsumer']['post']>[0]
            options: Parameters<(typeof client)['#Action=AssociateDataShareConsumer']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=AssociateDataShareConsumer'].post(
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

export function getGetActionAuthorizeClusterSecurityGroupIngressKey(
  options: Parameters<(typeof client)['#Action=AuthorizeClusterSecurityGroupIngress']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=AuthorizeClusterSecurityGroupIngress',
    '/#Action=AuthorizeClusterSecurityGroupIngress',
    keyArgs,
  ] as const
}

export function useGetActionAuthorizeClusterSecurityGroupIngress<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=AuthorizeClusterSecurityGroupIngress']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=AuthorizeClusterSecurityGroupIngress']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=AuthorizeClusterSecurityGroupIngress']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionAuthorizeClusterSecurityGroupIngressKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=AuthorizeClusterSecurityGroupIngress']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=AuthorizeClusterSecurityGroupIngress'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionAuthorizeClusterSecurityGroupIngress<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=AuthorizeClusterSecurityGroupIngress']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=AuthorizeClusterSecurityGroupIngress']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=AuthorizeClusterSecurityGroupIngress']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionAuthorizeClusterSecurityGroupIngressKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=AuthorizeClusterSecurityGroupIngress']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=AuthorizeClusterSecurityGroupIngress'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionAuthorizeClusterSecurityGroupIngressKey() {
  return [
    '#Action=AuthorizeClusterSecurityGroupIngress',
    '/#Action=AuthorizeClusterSecurityGroupIngress',
    'POST',
  ] as const
}

export function usePostActionAuthorizeClusterSecurityGroupIngress<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=AuthorizeClusterSecurityGroupIngress']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=AuthorizeClusterSecurityGroupIngress']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=AuthorizeClusterSecurityGroupIngress']['post']>[0]
      options: Parameters<
        (typeof client)['#Action=AuthorizeClusterSecurityGroupIngress']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionAuthorizeClusterSecurityGroupIngressKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#Action=AuthorizeClusterSecurityGroupIngress']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=AuthorizeClusterSecurityGroupIngress']['post']>[0]
        options: Parameters<
          (typeof client)['#Action=AuthorizeClusterSecurityGroupIngress']['post']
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
              (typeof client)['#Action=AuthorizeClusterSecurityGroupIngress']['post']
            >[0]
            options: Parameters<
              (typeof client)['#Action=AuthorizeClusterSecurityGroupIngress']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=AuthorizeClusterSecurityGroupIngress'].post(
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

export function getGetActionAuthorizeDataShareKey(
  options: Parameters<(typeof client)['#Action=AuthorizeDataShare']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=AuthorizeDataShare', '/#Action=AuthorizeDataShare', keyArgs] as const
}

export function useGetActionAuthorizeDataShare<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AuthorizeDataShare']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=AuthorizeDataShare']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=AuthorizeDataShare']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionAuthorizeDataShareKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=AuthorizeDataShare']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=AuthorizeDataShare'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionAuthorizeDataShare<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AuthorizeDataShare']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=AuthorizeDataShare']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=AuthorizeDataShare']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionAuthorizeDataShareKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=AuthorizeDataShare']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=AuthorizeDataShare'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionAuthorizeDataShareKey() {
  return ['#Action=AuthorizeDataShare', '/#Action=AuthorizeDataShare', 'POST'] as const
}

export function usePostActionAuthorizeDataShare<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AuthorizeDataShare']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=AuthorizeDataShare']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=AuthorizeDataShare']['post']>[0]
      options: Parameters<(typeof client)['#Action=AuthorizeDataShare']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionAuthorizeDataShareKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=AuthorizeDataShare']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=AuthorizeDataShare']['post']>[0]
        options: Parameters<(typeof client)['#Action=AuthorizeDataShare']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=AuthorizeDataShare']['post']>[0]
            options: Parameters<(typeof client)['#Action=AuthorizeDataShare']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=AuthorizeDataShare'].post(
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

export function getGetActionAuthorizeEndpointAccessKey(
  options: Parameters<(typeof client)['#Action=AuthorizeEndpointAccess']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=AuthorizeEndpointAccess', '/#Action=AuthorizeEndpointAccess', keyArgs] as const
}

export function useGetActionAuthorizeEndpointAccess<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AuthorizeEndpointAccess']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=AuthorizeEndpointAccess']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=AuthorizeEndpointAccess']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionAuthorizeEndpointAccessKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=AuthorizeEndpointAccess']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=AuthorizeEndpointAccess'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionAuthorizeEndpointAccess<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AuthorizeEndpointAccess']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=AuthorizeEndpointAccess']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=AuthorizeEndpointAccess']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionAuthorizeEndpointAccessKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=AuthorizeEndpointAccess']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=AuthorizeEndpointAccess'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionAuthorizeEndpointAccessKey() {
  return ['#Action=AuthorizeEndpointAccess', '/#Action=AuthorizeEndpointAccess', 'POST'] as const
}

export function usePostActionAuthorizeEndpointAccess<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AuthorizeEndpointAccess']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=AuthorizeEndpointAccess']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=AuthorizeEndpointAccess']['post']>[0]
      options: Parameters<(typeof client)['#Action=AuthorizeEndpointAccess']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionAuthorizeEndpointAccessKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=AuthorizeEndpointAccess']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=AuthorizeEndpointAccess']['post']>[0]
        options: Parameters<(typeof client)['#Action=AuthorizeEndpointAccess']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=AuthorizeEndpointAccess']['post']>[0]
            options: Parameters<(typeof client)['#Action=AuthorizeEndpointAccess']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=AuthorizeEndpointAccess'].post(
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

export function getGetActionAuthorizeSnapshotAccessKey(
  options: Parameters<(typeof client)['#Action=AuthorizeSnapshotAccess']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=AuthorizeSnapshotAccess', '/#Action=AuthorizeSnapshotAccess', keyArgs] as const
}

export function useGetActionAuthorizeSnapshotAccess<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AuthorizeSnapshotAccess']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=AuthorizeSnapshotAccess']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=AuthorizeSnapshotAccess']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionAuthorizeSnapshotAccessKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=AuthorizeSnapshotAccess']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=AuthorizeSnapshotAccess'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionAuthorizeSnapshotAccess<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AuthorizeSnapshotAccess']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=AuthorizeSnapshotAccess']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=AuthorizeSnapshotAccess']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionAuthorizeSnapshotAccessKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=AuthorizeSnapshotAccess']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=AuthorizeSnapshotAccess'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionAuthorizeSnapshotAccessKey() {
  return ['#Action=AuthorizeSnapshotAccess', '/#Action=AuthorizeSnapshotAccess', 'POST'] as const
}

export function usePostActionAuthorizeSnapshotAccess<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AuthorizeSnapshotAccess']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=AuthorizeSnapshotAccess']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=AuthorizeSnapshotAccess']['post']>[0]
      options: Parameters<(typeof client)['#Action=AuthorizeSnapshotAccess']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionAuthorizeSnapshotAccessKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=AuthorizeSnapshotAccess']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=AuthorizeSnapshotAccess']['post']>[0]
        options: Parameters<(typeof client)['#Action=AuthorizeSnapshotAccess']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=AuthorizeSnapshotAccess']['post']>[0]
            options: Parameters<(typeof client)['#Action=AuthorizeSnapshotAccess']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=AuthorizeSnapshotAccess'].post(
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

export function getGetActionBatchDeleteClusterSnapshotsKey(
  options: Parameters<(typeof client)['#Action=BatchDeleteClusterSnapshots']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=BatchDeleteClusterSnapshots',
    '/#Action=BatchDeleteClusterSnapshots',
    keyArgs,
  ] as const
}

export function useGetActionBatchDeleteClusterSnapshots<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=BatchDeleteClusterSnapshots']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=BatchDeleteClusterSnapshots']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=BatchDeleteClusterSnapshots']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionBatchDeleteClusterSnapshotsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=BatchDeleteClusterSnapshots']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=BatchDeleteClusterSnapshots'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionBatchDeleteClusterSnapshots<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=BatchDeleteClusterSnapshots']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=BatchDeleteClusterSnapshots']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=BatchDeleteClusterSnapshots']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionBatchDeleteClusterSnapshotsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=BatchDeleteClusterSnapshots']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=BatchDeleteClusterSnapshots'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionBatchDeleteClusterSnapshotsKey() {
  return [
    '#Action=BatchDeleteClusterSnapshots',
    '/#Action=BatchDeleteClusterSnapshots',
    'POST',
  ] as const
}

export function usePostActionBatchDeleteClusterSnapshots<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=BatchDeleteClusterSnapshots']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=BatchDeleteClusterSnapshots']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=BatchDeleteClusterSnapshots']['post']>[0]
      options: Parameters<(typeof client)['#Action=BatchDeleteClusterSnapshots']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionBatchDeleteClusterSnapshotsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=BatchDeleteClusterSnapshots']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=BatchDeleteClusterSnapshots']['post']>[0]
        options: Parameters<(typeof client)['#Action=BatchDeleteClusterSnapshots']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=BatchDeleteClusterSnapshots']['post']>[0]
            options: Parameters<(typeof client)['#Action=BatchDeleteClusterSnapshots']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=BatchDeleteClusterSnapshots'].post(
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

export function getGetActionBatchModifyClusterSnapshotsKey(
  options: Parameters<(typeof client)['#Action=BatchModifyClusterSnapshots']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=BatchModifyClusterSnapshots',
    '/#Action=BatchModifyClusterSnapshots',
    keyArgs,
  ] as const
}

export function useGetActionBatchModifyClusterSnapshots<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=BatchModifyClusterSnapshots']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=BatchModifyClusterSnapshots']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=BatchModifyClusterSnapshots']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionBatchModifyClusterSnapshotsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=BatchModifyClusterSnapshots']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=BatchModifyClusterSnapshots'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionBatchModifyClusterSnapshots<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=BatchModifyClusterSnapshots']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=BatchModifyClusterSnapshots']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=BatchModifyClusterSnapshots']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionBatchModifyClusterSnapshotsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=BatchModifyClusterSnapshots']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=BatchModifyClusterSnapshots'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionBatchModifyClusterSnapshotsKey() {
  return [
    '#Action=BatchModifyClusterSnapshots',
    '/#Action=BatchModifyClusterSnapshots',
    'POST',
  ] as const
}

export function usePostActionBatchModifyClusterSnapshots<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=BatchModifyClusterSnapshots']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=BatchModifyClusterSnapshots']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=BatchModifyClusterSnapshots']['post']>[0]
      options: Parameters<(typeof client)['#Action=BatchModifyClusterSnapshots']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionBatchModifyClusterSnapshotsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=BatchModifyClusterSnapshots']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=BatchModifyClusterSnapshots']['post']>[0]
        options: Parameters<(typeof client)['#Action=BatchModifyClusterSnapshots']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=BatchModifyClusterSnapshots']['post']>[0]
            options: Parameters<(typeof client)['#Action=BatchModifyClusterSnapshots']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=BatchModifyClusterSnapshots'].post(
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

export function getGetActionCancelResizeKey(
  options: Parameters<(typeof client)['#Action=CancelResize']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=CancelResize', '/#Action=CancelResize', keyArgs] as const
}

export function useGetActionCancelResize<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CancelResize']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CancelResize']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=CancelResize']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionCancelResizeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=CancelResize']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=CancelResize'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionCancelResize<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CancelResize']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CancelResize']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=CancelResize']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionCancelResizeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=CancelResize']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=CancelResize'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionCancelResizeKey() {
  return ['#Action=CancelResize', '/#Action=CancelResize', 'POST'] as const
}

export function usePostActionCancelResize<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CancelResize']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CancelResize']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=CancelResize']['post']>[0]
      options: Parameters<(typeof client)['#Action=CancelResize']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionCancelResizeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=CancelResize']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=CancelResize']['post']>[0]
        options: Parameters<(typeof client)['#Action=CancelResize']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=CancelResize']['post']>[0]
            options: Parameters<(typeof client)['#Action=CancelResize']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=CancelResize'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetActionCopyClusterSnapshotKey(
  options: Parameters<(typeof client)['#Action=CopyClusterSnapshot']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=CopyClusterSnapshot', '/#Action=CopyClusterSnapshot', keyArgs] as const
}

export function useGetActionCopyClusterSnapshot<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CopyClusterSnapshot']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CopyClusterSnapshot']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=CopyClusterSnapshot']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionCopyClusterSnapshotKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=CopyClusterSnapshot']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=CopyClusterSnapshot'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionCopyClusterSnapshot<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CopyClusterSnapshot']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CopyClusterSnapshot']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=CopyClusterSnapshot']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionCopyClusterSnapshotKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=CopyClusterSnapshot']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=CopyClusterSnapshot'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionCopyClusterSnapshotKey() {
  return ['#Action=CopyClusterSnapshot', '/#Action=CopyClusterSnapshot', 'POST'] as const
}

export function usePostActionCopyClusterSnapshot<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CopyClusterSnapshot']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CopyClusterSnapshot']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=CopyClusterSnapshot']['post']>[0]
      options: Parameters<(typeof client)['#Action=CopyClusterSnapshot']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionCopyClusterSnapshotKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=CopyClusterSnapshot']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=CopyClusterSnapshot']['post']>[0]
        options: Parameters<(typeof client)['#Action=CopyClusterSnapshot']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=CopyClusterSnapshot']['post']>[0]
            options: Parameters<(typeof client)['#Action=CopyClusterSnapshot']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=CopyClusterSnapshot'].post(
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

export function getGetActionCreateAuthenticationProfileKey(
  options: Parameters<(typeof client)['#Action=CreateAuthenticationProfile']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=CreateAuthenticationProfile',
    '/#Action=CreateAuthenticationProfile',
    keyArgs,
  ] as const
}

export function useGetActionCreateAuthenticationProfile<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateAuthenticationProfile']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateAuthenticationProfile']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=CreateAuthenticationProfile']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionCreateAuthenticationProfileKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=CreateAuthenticationProfile']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=CreateAuthenticationProfile'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionCreateAuthenticationProfile<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateAuthenticationProfile']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateAuthenticationProfile']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=CreateAuthenticationProfile']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionCreateAuthenticationProfileKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=CreateAuthenticationProfile']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=CreateAuthenticationProfile'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionCreateAuthenticationProfileKey() {
  return [
    '#Action=CreateAuthenticationProfile',
    '/#Action=CreateAuthenticationProfile',
    'POST',
  ] as const
}

export function usePostActionCreateAuthenticationProfile<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateAuthenticationProfile']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateAuthenticationProfile']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=CreateAuthenticationProfile']['post']>[0]
      options: Parameters<(typeof client)['#Action=CreateAuthenticationProfile']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionCreateAuthenticationProfileKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=CreateAuthenticationProfile']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=CreateAuthenticationProfile']['post']>[0]
        options: Parameters<(typeof client)['#Action=CreateAuthenticationProfile']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=CreateAuthenticationProfile']['post']>[0]
            options: Parameters<(typeof client)['#Action=CreateAuthenticationProfile']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=CreateAuthenticationProfile'].post(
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

export function getGetActionCreateClusterKey(
  options: Parameters<(typeof client)['#Action=CreateCluster']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=CreateCluster', '/#Action=CreateCluster', keyArgs] as const
}

export function useGetActionCreateCluster<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateCluster']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateCluster']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=CreateCluster']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionCreateClusterKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=CreateCluster']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=CreateCluster'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionCreateCluster<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateCluster']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateCluster']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=CreateCluster']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionCreateClusterKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=CreateCluster']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=CreateCluster'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionCreateClusterKey() {
  return ['#Action=CreateCluster', '/#Action=CreateCluster', 'POST'] as const
}

export function usePostActionCreateCluster<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateCluster']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateCluster']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=CreateCluster']['post']>[0]
      options: Parameters<(typeof client)['#Action=CreateCluster']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionCreateClusterKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=CreateCluster']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=CreateCluster']['post']>[0]
        options: Parameters<(typeof client)['#Action=CreateCluster']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=CreateCluster']['post']>[0]
            options: Parameters<(typeof client)['#Action=CreateCluster']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=CreateCluster'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetActionCreateClusterParameterGroupKey(
  options: Parameters<(typeof client)['#Action=CreateClusterParameterGroup']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=CreateClusterParameterGroup',
    '/#Action=CreateClusterParameterGroup',
    keyArgs,
  ] as const
}

export function useGetActionCreateClusterParameterGroup<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateClusterParameterGroup']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateClusterParameterGroup']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=CreateClusterParameterGroup']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionCreateClusterParameterGroupKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=CreateClusterParameterGroup']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=CreateClusterParameterGroup'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionCreateClusterParameterGroup<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateClusterParameterGroup']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateClusterParameterGroup']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=CreateClusterParameterGroup']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionCreateClusterParameterGroupKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=CreateClusterParameterGroup']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=CreateClusterParameterGroup'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionCreateClusterParameterGroupKey() {
  return [
    '#Action=CreateClusterParameterGroup',
    '/#Action=CreateClusterParameterGroup',
    'POST',
  ] as const
}

export function usePostActionCreateClusterParameterGroup<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateClusterParameterGroup']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateClusterParameterGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=CreateClusterParameterGroup']['post']>[0]
      options: Parameters<(typeof client)['#Action=CreateClusterParameterGroup']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionCreateClusterParameterGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=CreateClusterParameterGroup']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=CreateClusterParameterGroup']['post']>[0]
        options: Parameters<(typeof client)['#Action=CreateClusterParameterGroup']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=CreateClusterParameterGroup']['post']>[0]
            options: Parameters<(typeof client)['#Action=CreateClusterParameterGroup']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=CreateClusterParameterGroup'].post(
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

export function getGetActionCreateClusterSecurityGroupKey(
  options: Parameters<(typeof client)['#Action=CreateClusterSecurityGroup']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=CreateClusterSecurityGroup',
    '/#Action=CreateClusterSecurityGroup',
    keyArgs,
  ] as const
}

export function useGetActionCreateClusterSecurityGroup<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateClusterSecurityGroup']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateClusterSecurityGroup']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=CreateClusterSecurityGroup']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionCreateClusterSecurityGroupKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=CreateClusterSecurityGroup']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=CreateClusterSecurityGroup'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionCreateClusterSecurityGroup<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateClusterSecurityGroup']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateClusterSecurityGroup']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=CreateClusterSecurityGroup']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionCreateClusterSecurityGroupKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=CreateClusterSecurityGroup']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=CreateClusterSecurityGroup'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionCreateClusterSecurityGroupKey() {
  return [
    '#Action=CreateClusterSecurityGroup',
    '/#Action=CreateClusterSecurityGroup',
    'POST',
  ] as const
}

export function usePostActionCreateClusterSecurityGroup<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateClusterSecurityGroup']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateClusterSecurityGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=CreateClusterSecurityGroup']['post']>[0]
      options: Parameters<(typeof client)['#Action=CreateClusterSecurityGroup']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionCreateClusterSecurityGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=CreateClusterSecurityGroup']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=CreateClusterSecurityGroup']['post']>[0]
        options: Parameters<(typeof client)['#Action=CreateClusterSecurityGroup']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=CreateClusterSecurityGroup']['post']>[0]
            options: Parameters<(typeof client)['#Action=CreateClusterSecurityGroup']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=CreateClusterSecurityGroup'].post(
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

export function getGetActionCreateClusterSnapshotKey(
  options: Parameters<(typeof client)['#Action=CreateClusterSnapshot']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=CreateClusterSnapshot', '/#Action=CreateClusterSnapshot', keyArgs] as const
}

export function useGetActionCreateClusterSnapshot<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateClusterSnapshot']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateClusterSnapshot']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=CreateClusterSnapshot']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionCreateClusterSnapshotKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=CreateClusterSnapshot']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=CreateClusterSnapshot'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionCreateClusterSnapshot<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateClusterSnapshot']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateClusterSnapshot']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=CreateClusterSnapshot']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionCreateClusterSnapshotKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=CreateClusterSnapshot']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=CreateClusterSnapshot'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionCreateClusterSnapshotKey() {
  return ['#Action=CreateClusterSnapshot', '/#Action=CreateClusterSnapshot', 'POST'] as const
}

export function usePostActionCreateClusterSnapshot<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateClusterSnapshot']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateClusterSnapshot']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=CreateClusterSnapshot']['post']>[0]
      options: Parameters<(typeof client)['#Action=CreateClusterSnapshot']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionCreateClusterSnapshotKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=CreateClusterSnapshot']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=CreateClusterSnapshot']['post']>[0]
        options: Parameters<(typeof client)['#Action=CreateClusterSnapshot']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=CreateClusterSnapshot']['post']>[0]
            options: Parameters<(typeof client)['#Action=CreateClusterSnapshot']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=CreateClusterSnapshot'].post(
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

export function getGetActionCreateClusterSubnetGroupKey(
  options: Parameters<(typeof client)['#Action=CreateClusterSubnetGroup']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=CreateClusterSubnetGroup', '/#Action=CreateClusterSubnetGroup', keyArgs] as const
}

export function useGetActionCreateClusterSubnetGroup<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateClusterSubnetGroup']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateClusterSubnetGroup']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=CreateClusterSubnetGroup']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionCreateClusterSubnetGroupKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=CreateClusterSubnetGroup']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=CreateClusterSubnetGroup'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionCreateClusterSubnetGroup<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateClusterSubnetGroup']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateClusterSubnetGroup']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=CreateClusterSubnetGroup']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionCreateClusterSubnetGroupKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=CreateClusterSubnetGroup']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=CreateClusterSubnetGroup'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionCreateClusterSubnetGroupKey() {
  return ['#Action=CreateClusterSubnetGroup', '/#Action=CreateClusterSubnetGroup', 'POST'] as const
}

export function usePostActionCreateClusterSubnetGroup<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateClusterSubnetGroup']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateClusterSubnetGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=CreateClusterSubnetGroup']['post']>[0]
      options: Parameters<(typeof client)['#Action=CreateClusterSubnetGroup']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionCreateClusterSubnetGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=CreateClusterSubnetGroup']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=CreateClusterSubnetGroup']['post']>[0]
        options: Parameters<(typeof client)['#Action=CreateClusterSubnetGroup']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=CreateClusterSubnetGroup']['post']>[0]
            options: Parameters<(typeof client)['#Action=CreateClusterSubnetGroup']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=CreateClusterSubnetGroup'].post(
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

export function getGetActionCreateEndpointAccessKey(
  options: Parameters<(typeof client)['#Action=CreateEndpointAccess']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=CreateEndpointAccess', '/#Action=CreateEndpointAccess', keyArgs] as const
}

export function useGetActionCreateEndpointAccess<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateEndpointAccess']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateEndpointAccess']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=CreateEndpointAccess']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionCreateEndpointAccessKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=CreateEndpointAccess']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=CreateEndpointAccess'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionCreateEndpointAccess<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateEndpointAccess']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateEndpointAccess']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=CreateEndpointAccess']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionCreateEndpointAccessKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=CreateEndpointAccess']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=CreateEndpointAccess'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionCreateEndpointAccessKey() {
  return ['#Action=CreateEndpointAccess', '/#Action=CreateEndpointAccess', 'POST'] as const
}

export function usePostActionCreateEndpointAccess<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateEndpointAccess']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateEndpointAccess']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=CreateEndpointAccess']['post']>[0]
      options: Parameters<(typeof client)['#Action=CreateEndpointAccess']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionCreateEndpointAccessKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=CreateEndpointAccess']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=CreateEndpointAccess']['post']>[0]
        options: Parameters<(typeof client)['#Action=CreateEndpointAccess']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=CreateEndpointAccess']['post']>[0]
            options: Parameters<(typeof client)['#Action=CreateEndpointAccess']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=CreateEndpointAccess'].post(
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

export function getGetActionCreateEventSubscriptionKey(
  options: Parameters<(typeof client)['#Action=CreateEventSubscription']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=CreateEventSubscription', '/#Action=CreateEventSubscription', keyArgs] as const
}

export function useGetActionCreateEventSubscription<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateEventSubscription']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateEventSubscription']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=CreateEventSubscription']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionCreateEventSubscriptionKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=CreateEventSubscription']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=CreateEventSubscription'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionCreateEventSubscription<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateEventSubscription']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateEventSubscription']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=CreateEventSubscription']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionCreateEventSubscriptionKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=CreateEventSubscription']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=CreateEventSubscription'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionCreateEventSubscriptionKey() {
  return ['#Action=CreateEventSubscription', '/#Action=CreateEventSubscription', 'POST'] as const
}

export function usePostActionCreateEventSubscription<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateEventSubscription']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateEventSubscription']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=CreateEventSubscription']['post']>[0]
      options: Parameters<(typeof client)['#Action=CreateEventSubscription']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionCreateEventSubscriptionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=CreateEventSubscription']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=CreateEventSubscription']['post']>[0]
        options: Parameters<(typeof client)['#Action=CreateEventSubscription']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=CreateEventSubscription']['post']>[0]
            options: Parameters<(typeof client)['#Action=CreateEventSubscription']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=CreateEventSubscription'].post(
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

export function getGetActionCreateHsmClientCertificateKey(
  options: Parameters<(typeof client)['#Action=CreateHsmClientCertificate']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=CreateHsmClientCertificate',
    '/#Action=CreateHsmClientCertificate',
    keyArgs,
  ] as const
}

export function useGetActionCreateHsmClientCertificate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateHsmClientCertificate']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateHsmClientCertificate']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=CreateHsmClientCertificate']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionCreateHsmClientCertificateKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=CreateHsmClientCertificate']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=CreateHsmClientCertificate'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionCreateHsmClientCertificate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateHsmClientCertificate']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateHsmClientCertificate']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=CreateHsmClientCertificate']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionCreateHsmClientCertificateKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=CreateHsmClientCertificate']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=CreateHsmClientCertificate'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionCreateHsmClientCertificateKey() {
  return [
    '#Action=CreateHsmClientCertificate',
    '/#Action=CreateHsmClientCertificate',
    'POST',
  ] as const
}

export function usePostActionCreateHsmClientCertificate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateHsmClientCertificate']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateHsmClientCertificate']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=CreateHsmClientCertificate']['post']>[0]
      options: Parameters<(typeof client)['#Action=CreateHsmClientCertificate']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionCreateHsmClientCertificateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=CreateHsmClientCertificate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=CreateHsmClientCertificate']['post']>[0]
        options: Parameters<(typeof client)['#Action=CreateHsmClientCertificate']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=CreateHsmClientCertificate']['post']>[0]
            options: Parameters<(typeof client)['#Action=CreateHsmClientCertificate']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=CreateHsmClientCertificate'].post(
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

export function getGetActionCreateHsmConfigurationKey(
  options: Parameters<(typeof client)['#Action=CreateHsmConfiguration']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=CreateHsmConfiguration', '/#Action=CreateHsmConfiguration', keyArgs] as const
}

export function useGetActionCreateHsmConfiguration<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateHsmConfiguration']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateHsmConfiguration']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=CreateHsmConfiguration']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionCreateHsmConfigurationKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=CreateHsmConfiguration']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=CreateHsmConfiguration'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionCreateHsmConfiguration<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateHsmConfiguration']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateHsmConfiguration']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=CreateHsmConfiguration']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionCreateHsmConfigurationKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=CreateHsmConfiguration']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=CreateHsmConfiguration'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionCreateHsmConfigurationKey() {
  return ['#Action=CreateHsmConfiguration', '/#Action=CreateHsmConfiguration', 'POST'] as const
}

export function usePostActionCreateHsmConfiguration<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateHsmConfiguration']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateHsmConfiguration']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=CreateHsmConfiguration']['post']>[0]
      options: Parameters<(typeof client)['#Action=CreateHsmConfiguration']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionCreateHsmConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=CreateHsmConfiguration']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=CreateHsmConfiguration']['post']>[0]
        options: Parameters<(typeof client)['#Action=CreateHsmConfiguration']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=CreateHsmConfiguration']['post']>[0]
            options: Parameters<(typeof client)['#Action=CreateHsmConfiguration']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=CreateHsmConfiguration'].post(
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

export function getGetActionCreateScheduledActionKey(
  options: Parameters<(typeof client)['#Action=CreateScheduledAction']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=CreateScheduledAction', '/#Action=CreateScheduledAction', keyArgs] as const
}

export function useGetActionCreateScheduledAction<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateScheduledAction']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateScheduledAction']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=CreateScheduledAction']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionCreateScheduledActionKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=CreateScheduledAction']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=CreateScheduledAction'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionCreateScheduledAction<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateScheduledAction']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateScheduledAction']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=CreateScheduledAction']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionCreateScheduledActionKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=CreateScheduledAction']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=CreateScheduledAction'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionCreateScheduledActionKey() {
  return ['#Action=CreateScheduledAction', '/#Action=CreateScheduledAction', 'POST'] as const
}

export function usePostActionCreateScheduledAction<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateScheduledAction']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateScheduledAction']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=CreateScheduledAction']['post']>[0]
      options: Parameters<(typeof client)['#Action=CreateScheduledAction']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionCreateScheduledActionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=CreateScheduledAction']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=CreateScheduledAction']['post']>[0]
        options: Parameters<(typeof client)['#Action=CreateScheduledAction']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=CreateScheduledAction']['post']>[0]
            options: Parameters<(typeof client)['#Action=CreateScheduledAction']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=CreateScheduledAction'].post(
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

export function getGetActionCreateSnapshotCopyGrantKey(
  options: Parameters<(typeof client)['#Action=CreateSnapshotCopyGrant']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=CreateSnapshotCopyGrant', '/#Action=CreateSnapshotCopyGrant', keyArgs] as const
}

export function useGetActionCreateSnapshotCopyGrant<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateSnapshotCopyGrant']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateSnapshotCopyGrant']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=CreateSnapshotCopyGrant']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionCreateSnapshotCopyGrantKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=CreateSnapshotCopyGrant']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=CreateSnapshotCopyGrant'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionCreateSnapshotCopyGrant<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateSnapshotCopyGrant']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateSnapshotCopyGrant']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=CreateSnapshotCopyGrant']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionCreateSnapshotCopyGrantKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=CreateSnapshotCopyGrant']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=CreateSnapshotCopyGrant'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionCreateSnapshotCopyGrantKey() {
  return ['#Action=CreateSnapshotCopyGrant', '/#Action=CreateSnapshotCopyGrant', 'POST'] as const
}

export function usePostActionCreateSnapshotCopyGrant<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateSnapshotCopyGrant']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateSnapshotCopyGrant']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=CreateSnapshotCopyGrant']['post']>[0]
      options: Parameters<(typeof client)['#Action=CreateSnapshotCopyGrant']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionCreateSnapshotCopyGrantKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=CreateSnapshotCopyGrant']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=CreateSnapshotCopyGrant']['post']>[0]
        options: Parameters<(typeof client)['#Action=CreateSnapshotCopyGrant']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=CreateSnapshotCopyGrant']['post']>[0]
            options: Parameters<(typeof client)['#Action=CreateSnapshotCopyGrant']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=CreateSnapshotCopyGrant'].post(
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

export function getGetActionCreateSnapshotScheduleKey(
  options: Parameters<(typeof client)['#Action=CreateSnapshotSchedule']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=CreateSnapshotSchedule', '/#Action=CreateSnapshotSchedule', keyArgs] as const
}

export function useGetActionCreateSnapshotSchedule<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateSnapshotSchedule']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateSnapshotSchedule']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=CreateSnapshotSchedule']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionCreateSnapshotScheduleKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=CreateSnapshotSchedule']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=CreateSnapshotSchedule'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionCreateSnapshotSchedule<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateSnapshotSchedule']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateSnapshotSchedule']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=CreateSnapshotSchedule']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionCreateSnapshotScheduleKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=CreateSnapshotSchedule']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=CreateSnapshotSchedule'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionCreateSnapshotScheduleKey() {
  return ['#Action=CreateSnapshotSchedule', '/#Action=CreateSnapshotSchedule', 'POST'] as const
}

export function usePostActionCreateSnapshotSchedule<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateSnapshotSchedule']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateSnapshotSchedule']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=CreateSnapshotSchedule']['post']>[0]
      options: Parameters<(typeof client)['#Action=CreateSnapshotSchedule']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionCreateSnapshotScheduleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=CreateSnapshotSchedule']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=CreateSnapshotSchedule']['post']>[0]
        options: Parameters<(typeof client)['#Action=CreateSnapshotSchedule']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=CreateSnapshotSchedule']['post']>[0]
            options: Parameters<(typeof client)['#Action=CreateSnapshotSchedule']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=CreateSnapshotSchedule'].post(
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

export function getGetActionCreateTagsKey(
  options: Parameters<(typeof client)['#Action=CreateTags']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=CreateTags', '/#Action=CreateTags', keyArgs] as const
}

export function useGetActionCreateTags<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateTags']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateTags']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=CreateTags']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionCreateTagsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=CreateTags']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=CreateTags'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionCreateTags<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateTags']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateTags']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=CreateTags']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionCreateTagsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=CreateTags']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=CreateTags'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionCreateTagsKey() {
  return ['#Action=CreateTags', '/#Action=CreateTags', 'POST'] as const
}

export function usePostActionCreateTags<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateTags']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateTags']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=CreateTags']['post']>[0]
      options: Parameters<(typeof client)['#Action=CreateTags']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionCreateTagsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=CreateTags']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=CreateTags']['post']>[0]
        options: Parameters<(typeof client)['#Action=CreateTags']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=CreateTags']['post']>[0]
            options: Parameters<(typeof client)['#Action=CreateTags']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=CreateTags'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetActionCreateUsageLimitKey(
  options: Parameters<(typeof client)['#Action=CreateUsageLimit']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=CreateUsageLimit', '/#Action=CreateUsageLimit', keyArgs] as const
}

export function useGetActionCreateUsageLimit<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateUsageLimit']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateUsageLimit']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=CreateUsageLimit']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionCreateUsageLimitKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=CreateUsageLimit']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=CreateUsageLimit'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionCreateUsageLimit<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateUsageLimit']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateUsageLimit']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=CreateUsageLimit']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionCreateUsageLimitKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=CreateUsageLimit']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=CreateUsageLimit'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionCreateUsageLimitKey() {
  return ['#Action=CreateUsageLimit', '/#Action=CreateUsageLimit', 'POST'] as const
}

export function usePostActionCreateUsageLimit<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateUsageLimit']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateUsageLimit']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=CreateUsageLimit']['post']>[0]
      options: Parameters<(typeof client)['#Action=CreateUsageLimit']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionCreateUsageLimitKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=CreateUsageLimit']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=CreateUsageLimit']['post']>[0]
        options: Parameters<(typeof client)['#Action=CreateUsageLimit']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=CreateUsageLimit']['post']>[0]
            options: Parameters<(typeof client)['#Action=CreateUsageLimit']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=CreateUsageLimit'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetActionDeauthorizeDataShareKey(
  options: Parameters<(typeof client)['#Action=DeauthorizeDataShare']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DeauthorizeDataShare', '/#Action=DeauthorizeDataShare', keyArgs] as const
}

export function useGetActionDeauthorizeDataShare<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeauthorizeDataShare']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeauthorizeDataShare']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DeauthorizeDataShare']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDeauthorizeDataShareKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DeauthorizeDataShare']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=DeauthorizeDataShare'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionDeauthorizeDataShare<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeauthorizeDataShare']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeauthorizeDataShare']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DeauthorizeDataShare']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDeauthorizeDataShareKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DeauthorizeDataShare']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=DeauthorizeDataShare'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionDeauthorizeDataShareKey() {
  return ['#Action=DeauthorizeDataShare', '/#Action=DeauthorizeDataShare', 'POST'] as const
}

export function usePostActionDeauthorizeDataShare<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeauthorizeDataShare']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeauthorizeDataShare']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=DeauthorizeDataShare']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeauthorizeDataShare']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionDeauthorizeDataShareKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DeauthorizeDataShare']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=DeauthorizeDataShare']['post']>[0]
        options: Parameters<(typeof client)['#Action=DeauthorizeDataShare']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=DeauthorizeDataShare']['post']>[0]
            options: Parameters<(typeof client)['#Action=DeauthorizeDataShare']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=DeauthorizeDataShare'].post(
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

export function getGetActionDeleteAuthenticationProfileKey(
  options: Parameters<(typeof client)['#Action=DeleteAuthenticationProfile']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DeleteAuthenticationProfile',
    '/#Action=DeleteAuthenticationProfile',
    keyArgs,
  ] as const
}

export function useGetActionDeleteAuthenticationProfile<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteAuthenticationProfile']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteAuthenticationProfile']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DeleteAuthenticationProfile']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDeleteAuthenticationProfileKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DeleteAuthenticationProfile']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=DeleteAuthenticationProfile'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionDeleteAuthenticationProfile<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteAuthenticationProfile']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteAuthenticationProfile']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DeleteAuthenticationProfile']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDeleteAuthenticationProfileKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DeleteAuthenticationProfile']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=DeleteAuthenticationProfile'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionDeleteAuthenticationProfileKey() {
  return [
    '#Action=DeleteAuthenticationProfile',
    '/#Action=DeleteAuthenticationProfile',
    'POST',
  ] as const
}

export function usePostActionDeleteAuthenticationProfile<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteAuthenticationProfile']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteAuthenticationProfile']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=DeleteAuthenticationProfile']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteAuthenticationProfile']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionDeleteAuthenticationProfileKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DeleteAuthenticationProfile']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=DeleteAuthenticationProfile']['post']>[0]
        options: Parameters<(typeof client)['#Action=DeleteAuthenticationProfile']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=DeleteAuthenticationProfile']['post']>[0]
            options: Parameters<(typeof client)['#Action=DeleteAuthenticationProfile']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=DeleteAuthenticationProfile'].post(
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

export function getGetActionDeleteClusterKey(
  options: Parameters<(typeof client)['#Action=DeleteCluster']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DeleteCluster', '/#Action=DeleteCluster', keyArgs] as const
}

export function useGetActionDeleteCluster<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteCluster']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteCluster']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DeleteCluster']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDeleteClusterKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DeleteCluster']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=DeleteCluster'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionDeleteCluster<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteCluster']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteCluster']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DeleteCluster']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDeleteClusterKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DeleteCluster']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=DeleteCluster'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionDeleteClusterKey() {
  return ['#Action=DeleteCluster', '/#Action=DeleteCluster', 'POST'] as const
}

export function usePostActionDeleteCluster<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteCluster']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteCluster']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=DeleteCluster']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteCluster']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionDeleteClusterKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DeleteCluster']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=DeleteCluster']['post']>[0]
        options: Parameters<(typeof client)['#Action=DeleteCluster']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=DeleteCluster']['post']>[0]
            options: Parameters<(typeof client)['#Action=DeleteCluster']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=DeleteCluster'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetActionDeleteClusterParameterGroupKey(
  options: Parameters<(typeof client)['#Action=DeleteClusterParameterGroup']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DeleteClusterParameterGroup',
    '/#Action=DeleteClusterParameterGroup',
    keyArgs,
  ] as const
}

export function useGetActionDeleteClusterParameterGroup<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteClusterParameterGroup']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteClusterParameterGroup']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DeleteClusterParameterGroup']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDeleteClusterParameterGroupKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DeleteClusterParameterGroup']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=DeleteClusterParameterGroup'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionDeleteClusterParameterGroup<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteClusterParameterGroup']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteClusterParameterGroup']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DeleteClusterParameterGroup']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDeleteClusterParameterGroupKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DeleteClusterParameterGroup']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=DeleteClusterParameterGroup'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionDeleteClusterParameterGroupKey() {
  return [
    '#Action=DeleteClusterParameterGroup',
    '/#Action=DeleteClusterParameterGroup',
    'POST',
  ] as const
}

export function usePostActionDeleteClusterParameterGroup<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteClusterParameterGroup']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteClusterParameterGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=DeleteClusterParameterGroup']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteClusterParameterGroup']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionDeleteClusterParameterGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DeleteClusterParameterGroup']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=DeleteClusterParameterGroup']['post']>[0]
        options: Parameters<(typeof client)['#Action=DeleteClusterParameterGroup']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=DeleteClusterParameterGroup']['post']>[0]
            options: Parameters<(typeof client)['#Action=DeleteClusterParameterGroup']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=DeleteClusterParameterGroup'].post(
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

export function getGetActionDeleteClusterSecurityGroupKey(
  options: Parameters<(typeof client)['#Action=DeleteClusterSecurityGroup']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DeleteClusterSecurityGroup',
    '/#Action=DeleteClusterSecurityGroup',
    keyArgs,
  ] as const
}

export function useGetActionDeleteClusterSecurityGroup<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteClusterSecurityGroup']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteClusterSecurityGroup']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DeleteClusterSecurityGroup']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDeleteClusterSecurityGroupKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DeleteClusterSecurityGroup']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=DeleteClusterSecurityGroup'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionDeleteClusterSecurityGroup<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteClusterSecurityGroup']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteClusterSecurityGroup']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DeleteClusterSecurityGroup']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDeleteClusterSecurityGroupKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DeleteClusterSecurityGroup']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=DeleteClusterSecurityGroup'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionDeleteClusterSecurityGroupKey() {
  return [
    '#Action=DeleteClusterSecurityGroup',
    '/#Action=DeleteClusterSecurityGroup',
    'POST',
  ] as const
}

export function usePostActionDeleteClusterSecurityGroup<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteClusterSecurityGroup']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteClusterSecurityGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=DeleteClusterSecurityGroup']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteClusterSecurityGroup']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionDeleteClusterSecurityGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DeleteClusterSecurityGroup']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=DeleteClusterSecurityGroup']['post']>[0]
        options: Parameters<(typeof client)['#Action=DeleteClusterSecurityGroup']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=DeleteClusterSecurityGroup']['post']>[0]
            options: Parameters<(typeof client)['#Action=DeleteClusterSecurityGroup']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=DeleteClusterSecurityGroup'].post(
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

export function getGetActionDeleteClusterSnapshotKey(
  options: Parameters<(typeof client)['#Action=DeleteClusterSnapshot']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DeleteClusterSnapshot', '/#Action=DeleteClusterSnapshot', keyArgs] as const
}

export function useGetActionDeleteClusterSnapshot<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteClusterSnapshot']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteClusterSnapshot']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DeleteClusterSnapshot']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDeleteClusterSnapshotKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DeleteClusterSnapshot']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=DeleteClusterSnapshot'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionDeleteClusterSnapshot<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteClusterSnapshot']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteClusterSnapshot']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DeleteClusterSnapshot']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDeleteClusterSnapshotKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DeleteClusterSnapshot']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=DeleteClusterSnapshot'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionDeleteClusterSnapshotKey() {
  return ['#Action=DeleteClusterSnapshot', '/#Action=DeleteClusterSnapshot', 'POST'] as const
}

export function usePostActionDeleteClusterSnapshot<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteClusterSnapshot']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteClusterSnapshot']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=DeleteClusterSnapshot']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteClusterSnapshot']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionDeleteClusterSnapshotKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DeleteClusterSnapshot']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=DeleteClusterSnapshot']['post']>[0]
        options: Parameters<(typeof client)['#Action=DeleteClusterSnapshot']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=DeleteClusterSnapshot']['post']>[0]
            options: Parameters<(typeof client)['#Action=DeleteClusterSnapshot']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=DeleteClusterSnapshot'].post(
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

export function getGetActionDeleteClusterSubnetGroupKey(
  options: Parameters<(typeof client)['#Action=DeleteClusterSubnetGroup']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DeleteClusterSubnetGroup', '/#Action=DeleteClusterSubnetGroup', keyArgs] as const
}

export function useGetActionDeleteClusterSubnetGroup<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteClusterSubnetGroup']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteClusterSubnetGroup']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DeleteClusterSubnetGroup']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDeleteClusterSubnetGroupKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DeleteClusterSubnetGroup']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=DeleteClusterSubnetGroup'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionDeleteClusterSubnetGroup<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteClusterSubnetGroup']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteClusterSubnetGroup']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DeleteClusterSubnetGroup']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDeleteClusterSubnetGroupKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DeleteClusterSubnetGroup']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=DeleteClusterSubnetGroup'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionDeleteClusterSubnetGroupKey() {
  return ['#Action=DeleteClusterSubnetGroup', '/#Action=DeleteClusterSubnetGroup', 'POST'] as const
}

export function usePostActionDeleteClusterSubnetGroup<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteClusterSubnetGroup']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteClusterSubnetGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=DeleteClusterSubnetGroup']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteClusterSubnetGroup']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionDeleteClusterSubnetGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DeleteClusterSubnetGroup']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=DeleteClusterSubnetGroup']['post']>[0]
        options: Parameters<(typeof client)['#Action=DeleteClusterSubnetGroup']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=DeleteClusterSubnetGroup']['post']>[0]
            options: Parameters<(typeof client)['#Action=DeleteClusterSubnetGroup']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=DeleteClusterSubnetGroup'].post(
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

export function getGetActionDeleteEndpointAccessKey(
  options: Parameters<(typeof client)['#Action=DeleteEndpointAccess']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DeleteEndpointAccess', '/#Action=DeleteEndpointAccess', keyArgs] as const
}

export function useGetActionDeleteEndpointAccess<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteEndpointAccess']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteEndpointAccess']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DeleteEndpointAccess']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDeleteEndpointAccessKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DeleteEndpointAccess']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=DeleteEndpointAccess'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionDeleteEndpointAccess<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteEndpointAccess']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteEndpointAccess']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DeleteEndpointAccess']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDeleteEndpointAccessKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DeleteEndpointAccess']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=DeleteEndpointAccess'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionDeleteEndpointAccessKey() {
  return ['#Action=DeleteEndpointAccess', '/#Action=DeleteEndpointAccess', 'POST'] as const
}

export function usePostActionDeleteEndpointAccess<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteEndpointAccess']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteEndpointAccess']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=DeleteEndpointAccess']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteEndpointAccess']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionDeleteEndpointAccessKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DeleteEndpointAccess']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=DeleteEndpointAccess']['post']>[0]
        options: Parameters<(typeof client)['#Action=DeleteEndpointAccess']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=DeleteEndpointAccess']['post']>[0]
            options: Parameters<(typeof client)['#Action=DeleteEndpointAccess']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=DeleteEndpointAccess'].post(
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

export function getGetActionDeleteEventSubscriptionKey(
  options: Parameters<(typeof client)['#Action=DeleteEventSubscription']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DeleteEventSubscription', '/#Action=DeleteEventSubscription', keyArgs] as const
}

export function useGetActionDeleteEventSubscription<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteEventSubscription']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteEventSubscription']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DeleteEventSubscription']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDeleteEventSubscriptionKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DeleteEventSubscription']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=DeleteEventSubscription'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionDeleteEventSubscription<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteEventSubscription']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteEventSubscription']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DeleteEventSubscription']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDeleteEventSubscriptionKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DeleteEventSubscription']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=DeleteEventSubscription'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionDeleteEventSubscriptionKey() {
  return ['#Action=DeleteEventSubscription', '/#Action=DeleteEventSubscription', 'POST'] as const
}

export function usePostActionDeleteEventSubscription<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteEventSubscription']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteEventSubscription']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=DeleteEventSubscription']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteEventSubscription']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionDeleteEventSubscriptionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DeleteEventSubscription']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=DeleteEventSubscription']['post']>[0]
        options: Parameters<(typeof client)['#Action=DeleteEventSubscription']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=DeleteEventSubscription']['post']>[0]
            options: Parameters<(typeof client)['#Action=DeleteEventSubscription']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=DeleteEventSubscription'].post(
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

export function getGetActionDeleteHsmClientCertificateKey(
  options: Parameters<(typeof client)['#Action=DeleteHsmClientCertificate']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DeleteHsmClientCertificate',
    '/#Action=DeleteHsmClientCertificate',
    keyArgs,
  ] as const
}

export function useGetActionDeleteHsmClientCertificate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteHsmClientCertificate']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteHsmClientCertificate']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DeleteHsmClientCertificate']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDeleteHsmClientCertificateKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DeleteHsmClientCertificate']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=DeleteHsmClientCertificate'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionDeleteHsmClientCertificate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteHsmClientCertificate']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteHsmClientCertificate']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DeleteHsmClientCertificate']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDeleteHsmClientCertificateKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DeleteHsmClientCertificate']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=DeleteHsmClientCertificate'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionDeleteHsmClientCertificateKey() {
  return [
    '#Action=DeleteHsmClientCertificate',
    '/#Action=DeleteHsmClientCertificate',
    'POST',
  ] as const
}

export function usePostActionDeleteHsmClientCertificate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteHsmClientCertificate']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteHsmClientCertificate']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=DeleteHsmClientCertificate']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteHsmClientCertificate']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionDeleteHsmClientCertificateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DeleteHsmClientCertificate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=DeleteHsmClientCertificate']['post']>[0]
        options: Parameters<(typeof client)['#Action=DeleteHsmClientCertificate']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=DeleteHsmClientCertificate']['post']>[0]
            options: Parameters<(typeof client)['#Action=DeleteHsmClientCertificate']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=DeleteHsmClientCertificate'].post(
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

export function getGetActionDeleteHsmConfigurationKey(
  options: Parameters<(typeof client)['#Action=DeleteHsmConfiguration']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DeleteHsmConfiguration', '/#Action=DeleteHsmConfiguration', keyArgs] as const
}

export function useGetActionDeleteHsmConfiguration<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteHsmConfiguration']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteHsmConfiguration']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DeleteHsmConfiguration']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDeleteHsmConfigurationKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DeleteHsmConfiguration']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=DeleteHsmConfiguration'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionDeleteHsmConfiguration<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteHsmConfiguration']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteHsmConfiguration']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DeleteHsmConfiguration']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDeleteHsmConfigurationKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DeleteHsmConfiguration']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=DeleteHsmConfiguration'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionDeleteHsmConfigurationKey() {
  return ['#Action=DeleteHsmConfiguration', '/#Action=DeleteHsmConfiguration', 'POST'] as const
}

export function usePostActionDeleteHsmConfiguration<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteHsmConfiguration']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteHsmConfiguration']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=DeleteHsmConfiguration']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteHsmConfiguration']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionDeleteHsmConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DeleteHsmConfiguration']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=DeleteHsmConfiguration']['post']>[0]
        options: Parameters<(typeof client)['#Action=DeleteHsmConfiguration']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=DeleteHsmConfiguration']['post']>[0]
            options: Parameters<(typeof client)['#Action=DeleteHsmConfiguration']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=DeleteHsmConfiguration'].post(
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

export function getGetActionDeletePartnerKey(
  options: Parameters<(typeof client)['#Action=DeletePartner']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DeletePartner', '/#Action=DeletePartner', keyArgs] as const
}

export function useGetActionDeletePartner<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeletePartner']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeletePartner']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DeletePartner']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDeletePartnerKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DeletePartner']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=DeletePartner'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionDeletePartner<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeletePartner']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeletePartner']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DeletePartner']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDeletePartnerKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DeletePartner']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=DeletePartner'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionDeletePartnerKey() {
  return ['#Action=DeletePartner', '/#Action=DeletePartner', 'POST'] as const
}

export function usePostActionDeletePartner<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeletePartner']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeletePartner']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=DeletePartner']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeletePartner']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionDeletePartnerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DeletePartner']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=DeletePartner']['post']>[0]
        options: Parameters<(typeof client)['#Action=DeletePartner']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=DeletePartner']['post']>[0]
            options: Parameters<(typeof client)['#Action=DeletePartner']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=DeletePartner'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetActionDeleteScheduledActionKey(
  options: Parameters<(typeof client)['#Action=DeleteScheduledAction']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DeleteScheduledAction', '/#Action=DeleteScheduledAction', keyArgs] as const
}

export function useGetActionDeleteScheduledAction<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteScheduledAction']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteScheduledAction']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DeleteScheduledAction']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDeleteScheduledActionKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DeleteScheduledAction']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=DeleteScheduledAction'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionDeleteScheduledAction<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteScheduledAction']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteScheduledAction']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DeleteScheduledAction']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDeleteScheduledActionKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DeleteScheduledAction']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=DeleteScheduledAction'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionDeleteScheduledActionKey() {
  return ['#Action=DeleteScheduledAction', '/#Action=DeleteScheduledAction', 'POST'] as const
}

export function usePostActionDeleteScheduledAction<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteScheduledAction']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteScheduledAction']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=DeleteScheduledAction']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteScheduledAction']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionDeleteScheduledActionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DeleteScheduledAction']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=DeleteScheduledAction']['post']>[0]
        options: Parameters<(typeof client)['#Action=DeleteScheduledAction']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=DeleteScheduledAction']['post']>[0]
            options: Parameters<(typeof client)['#Action=DeleteScheduledAction']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=DeleteScheduledAction'].post(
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

export function getGetActionDeleteSnapshotCopyGrantKey(
  options: Parameters<(typeof client)['#Action=DeleteSnapshotCopyGrant']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DeleteSnapshotCopyGrant', '/#Action=DeleteSnapshotCopyGrant', keyArgs] as const
}

export function useGetActionDeleteSnapshotCopyGrant<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteSnapshotCopyGrant']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteSnapshotCopyGrant']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DeleteSnapshotCopyGrant']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDeleteSnapshotCopyGrantKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DeleteSnapshotCopyGrant']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=DeleteSnapshotCopyGrant'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionDeleteSnapshotCopyGrant<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteSnapshotCopyGrant']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteSnapshotCopyGrant']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DeleteSnapshotCopyGrant']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDeleteSnapshotCopyGrantKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DeleteSnapshotCopyGrant']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=DeleteSnapshotCopyGrant'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionDeleteSnapshotCopyGrantKey() {
  return ['#Action=DeleteSnapshotCopyGrant', '/#Action=DeleteSnapshotCopyGrant', 'POST'] as const
}

export function usePostActionDeleteSnapshotCopyGrant<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteSnapshotCopyGrant']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteSnapshotCopyGrant']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=DeleteSnapshotCopyGrant']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteSnapshotCopyGrant']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionDeleteSnapshotCopyGrantKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DeleteSnapshotCopyGrant']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=DeleteSnapshotCopyGrant']['post']>[0]
        options: Parameters<(typeof client)['#Action=DeleteSnapshotCopyGrant']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=DeleteSnapshotCopyGrant']['post']>[0]
            options: Parameters<(typeof client)['#Action=DeleteSnapshotCopyGrant']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=DeleteSnapshotCopyGrant'].post(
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

export function getGetActionDeleteSnapshotScheduleKey(
  options: Parameters<(typeof client)['#Action=DeleteSnapshotSchedule']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DeleteSnapshotSchedule', '/#Action=DeleteSnapshotSchedule', keyArgs] as const
}

export function useGetActionDeleteSnapshotSchedule<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteSnapshotSchedule']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteSnapshotSchedule']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DeleteSnapshotSchedule']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDeleteSnapshotScheduleKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DeleteSnapshotSchedule']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=DeleteSnapshotSchedule'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionDeleteSnapshotSchedule<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteSnapshotSchedule']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteSnapshotSchedule']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DeleteSnapshotSchedule']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDeleteSnapshotScheduleKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DeleteSnapshotSchedule']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=DeleteSnapshotSchedule'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionDeleteSnapshotScheduleKey() {
  return ['#Action=DeleteSnapshotSchedule', '/#Action=DeleteSnapshotSchedule', 'POST'] as const
}

export function usePostActionDeleteSnapshotSchedule<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteSnapshotSchedule']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteSnapshotSchedule']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=DeleteSnapshotSchedule']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteSnapshotSchedule']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionDeleteSnapshotScheduleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DeleteSnapshotSchedule']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=DeleteSnapshotSchedule']['post']>[0]
        options: Parameters<(typeof client)['#Action=DeleteSnapshotSchedule']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=DeleteSnapshotSchedule']['post']>[0]
            options: Parameters<(typeof client)['#Action=DeleteSnapshotSchedule']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=DeleteSnapshotSchedule'].post(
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

export function getGetActionDeleteTagsKey(
  options: Parameters<(typeof client)['#Action=DeleteTags']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DeleteTags', '/#Action=DeleteTags', keyArgs] as const
}

export function useGetActionDeleteTags<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteTags']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteTags']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DeleteTags']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDeleteTagsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DeleteTags']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=DeleteTags'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionDeleteTags<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteTags']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteTags']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DeleteTags']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDeleteTagsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DeleteTags']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=DeleteTags'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionDeleteTagsKey() {
  return ['#Action=DeleteTags', '/#Action=DeleteTags', 'POST'] as const
}

export function usePostActionDeleteTags<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteTags']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteTags']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=DeleteTags']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteTags']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionDeleteTagsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DeleteTags']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=DeleteTags']['post']>[0]
        options: Parameters<(typeof client)['#Action=DeleteTags']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=DeleteTags']['post']>[0]
            options: Parameters<(typeof client)['#Action=DeleteTags']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=DeleteTags'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetActionDeleteUsageLimitKey(
  options: Parameters<(typeof client)['#Action=DeleteUsageLimit']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DeleteUsageLimit', '/#Action=DeleteUsageLimit', keyArgs] as const
}

export function useGetActionDeleteUsageLimit<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteUsageLimit']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteUsageLimit']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DeleteUsageLimit']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDeleteUsageLimitKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DeleteUsageLimit']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=DeleteUsageLimit'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionDeleteUsageLimit<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteUsageLimit']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteUsageLimit']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DeleteUsageLimit']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDeleteUsageLimitKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DeleteUsageLimit']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=DeleteUsageLimit'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionDeleteUsageLimitKey() {
  return ['#Action=DeleteUsageLimit', '/#Action=DeleteUsageLimit', 'POST'] as const
}

export function usePostActionDeleteUsageLimit<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteUsageLimit']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteUsageLimit']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=DeleteUsageLimit']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteUsageLimit']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionDeleteUsageLimitKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DeleteUsageLimit']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=DeleteUsageLimit']['post']>[0]
        options: Parameters<(typeof client)['#Action=DeleteUsageLimit']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=DeleteUsageLimit']['post']>[0]
            options: Parameters<(typeof client)['#Action=DeleteUsageLimit']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=DeleteUsageLimit'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetActionDescribeAccountAttributesKey(
  options: Parameters<(typeof client)['#Action=DescribeAccountAttributes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DescribeAccountAttributes',
    '/#Action=DescribeAccountAttributes',
    keyArgs,
  ] as const
}

export function useGetActionDescribeAccountAttributes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeAccountAttributes']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeAccountAttributes']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DescribeAccountAttributes']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDescribeAccountAttributesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeAccountAttributes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=DescribeAccountAttributes'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionDescribeAccountAttributes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeAccountAttributes']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeAccountAttributes']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DescribeAccountAttributes']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDescribeAccountAttributesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeAccountAttributes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=DescribeAccountAttributes'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionDescribeAccountAttributesKey() {
  return [
    '#Action=DescribeAccountAttributes',
    '/#Action=DescribeAccountAttributes',
    'POST',
  ] as const
}

export function usePostActionDescribeAccountAttributes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeAccountAttributes']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeAccountAttributes']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=DescribeAccountAttributes']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeAccountAttributes']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionDescribeAccountAttributesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeAccountAttributes']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=DescribeAccountAttributes']['post']>[0]
        options: Parameters<(typeof client)['#Action=DescribeAccountAttributes']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=DescribeAccountAttributes']['post']>[0]
            options: Parameters<(typeof client)['#Action=DescribeAccountAttributes']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=DescribeAccountAttributes'].post(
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

export function getGetActionDescribeAuthenticationProfilesKey(
  options: Parameters<(typeof client)['#Action=DescribeAuthenticationProfiles']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DescribeAuthenticationProfiles',
    '/#Action=DescribeAuthenticationProfiles',
    keyArgs,
  ] as const
}

export function useGetActionDescribeAuthenticationProfiles<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeAuthenticationProfiles']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeAuthenticationProfiles']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DescribeAuthenticationProfiles']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDescribeAuthenticationProfilesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeAuthenticationProfiles']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=DescribeAuthenticationProfiles'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionDescribeAuthenticationProfiles<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeAuthenticationProfiles']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeAuthenticationProfiles']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DescribeAuthenticationProfiles']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDescribeAuthenticationProfilesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeAuthenticationProfiles']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=DescribeAuthenticationProfiles'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionDescribeAuthenticationProfilesKey() {
  return [
    '#Action=DescribeAuthenticationProfiles',
    '/#Action=DescribeAuthenticationProfiles',
    'POST',
  ] as const
}

export function usePostActionDescribeAuthenticationProfiles<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeAuthenticationProfiles']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeAuthenticationProfiles']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=DescribeAuthenticationProfiles']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeAuthenticationProfiles']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionDescribeAuthenticationProfilesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeAuthenticationProfiles']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=DescribeAuthenticationProfiles']['post']>[0]
        options: Parameters<(typeof client)['#Action=DescribeAuthenticationProfiles']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=DescribeAuthenticationProfiles']['post']>[0]
            options: Parameters<
              (typeof client)['#Action=DescribeAuthenticationProfiles']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=DescribeAuthenticationProfiles'].post(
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

export function getGetActionDescribeClusterDbRevisionsKey(
  options: Parameters<(typeof client)['#Action=DescribeClusterDbRevisions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DescribeClusterDbRevisions',
    '/#Action=DescribeClusterDbRevisions',
    keyArgs,
  ] as const
}

export function useGetActionDescribeClusterDbRevisions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeClusterDbRevisions']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeClusterDbRevisions']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DescribeClusterDbRevisions']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDescribeClusterDbRevisionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeClusterDbRevisions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=DescribeClusterDbRevisions'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionDescribeClusterDbRevisions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeClusterDbRevisions']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeClusterDbRevisions']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DescribeClusterDbRevisions']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDescribeClusterDbRevisionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeClusterDbRevisions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=DescribeClusterDbRevisions'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionDescribeClusterDbRevisionsKey() {
  return [
    '#Action=DescribeClusterDbRevisions',
    '/#Action=DescribeClusterDbRevisions',
    'POST',
  ] as const
}

export function usePostActionDescribeClusterDbRevisions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeClusterDbRevisions']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeClusterDbRevisions']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=DescribeClusterDbRevisions']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeClusterDbRevisions']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionDescribeClusterDbRevisionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeClusterDbRevisions']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=DescribeClusterDbRevisions']['post']>[0]
        options: Parameters<(typeof client)['#Action=DescribeClusterDbRevisions']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=DescribeClusterDbRevisions']['post']>[0]
            options: Parameters<(typeof client)['#Action=DescribeClusterDbRevisions']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=DescribeClusterDbRevisions'].post(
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

export function getGetActionDescribeClusterParameterGroupsKey(
  options: Parameters<(typeof client)['#Action=DescribeClusterParameterGroups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DescribeClusterParameterGroups',
    '/#Action=DescribeClusterParameterGroups',
    keyArgs,
  ] as const
}

export function useGetActionDescribeClusterParameterGroups<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeClusterParameterGroups']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeClusterParameterGroups']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DescribeClusterParameterGroups']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDescribeClusterParameterGroupsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeClusterParameterGroups']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=DescribeClusterParameterGroups'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionDescribeClusterParameterGroups<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeClusterParameterGroups']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeClusterParameterGroups']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DescribeClusterParameterGroups']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDescribeClusterParameterGroupsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeClusterParameterGroups']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=DescribeClusterParameterGroups'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionDescribeClusterParameterGroupsKey() {
  return [
    '#Action=DescribeClusterParameterGroups',
    '/#Action=DescribeClusterParameterGroups',
    'POST',
  ] as const
}

export function usePostActionDescribeClusterParameterGroups<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeClusterParameterGroups']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeClusterParameterGroups']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=DescribeClusterParameterGroups']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeClusterParameterGroups']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionDescribeClusterParameterGroupsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeClusterParameterGroups']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=DescribeClusterParameterGroups']['post']>[0]
        options: Parameters<(typeof client)['#Action=DescribeClusterParameterGroups']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=DescribeClusterParameterGroups']['post']>[0]
            options: Parameters<
              (typeof client)['#Action=DescribeClusterParameterGroups']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=DescribeClusterParameterGroups'].post(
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

export function getGetActionDescribeClusterParametersKey(
  options: Parameters<(typeof client)['#Action=DescribeClusterParameters']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DescribeClusterParameters',
    '/#Action=DescribeClusterParameters',
    keyArgs,
  ] as const
}

export function useGetActionDescribeClusterParameters<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeClusterParameters']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeClusterParameters']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DescribeClusterParameters']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDescribeClusterParametersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeClusterParameters']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=DescribeClusterParameters'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionDescribeClusterParameters<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeClusterParameters']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeClusterParameters']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DescribeClusterParameters']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDescribeClusterParametersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeClusterParameters']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=DescribeClusterParameters'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionDescribeClusterParametersKey() {
  return [
    '#Action=DescribeClusterParameters',
    '/#Action=DescribeClusterParameters',
    'POST',
  ] as const
}

export function usePostActionDescribeClusterParameters<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeClusterParameters']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeClusterParameters']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=DescribeClusterParameters']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeClusterParameters']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionDescribeClusterParametersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeClusterParameters']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=DescribeClusterParameters']['post']>[0]
        options: Parameters<(typeof client)['#Action=DescribeClusterParameters']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=DescribeClusterParameters']['post']>[0]
            options: Parameters<(typeof client)['#Action=DescribeClusterParameters']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=DescribeClusterParameters'].post(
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

export function getGetActionDescribeClusterSecurityGroupsKey(
  options: Parameters<(typeof client)['#Action=DescribeClusterSecurityGroups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DescribeClusterSecurityGroups',
    '/#Action=DescribeClusterSecurityGroups',
    keyArgs,
  ] as const
}

export function useGetActionDescribeClusterSecurityGroups<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeClusterSecurityGroups']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeClusterSecurityGroups']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DescribeClusterSecurityGroups']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDescribeClusterSecurityGroupsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeClusterSecurityGroups']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=DescribeClusterSecurityGroups'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionDescribeClusterSecurityGroups<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeClusterSecurityGroups']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeClusterSecurityGroups']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DescribeClusterSecurityGroups']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDescribeClusterSecurityGroupsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeClusterSecurityGroups']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=DescribeClusterSecurityGroups'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionDescribeClusterSecurityGroupsKey() {
  return [
    '#Action=DescribeClusterSecurityGroups',
    '/#Action=DescribeClusterSecurityGroups',
    'POST',
  ] as const
}

export function usePostActionDescribeClusterSecurityGroups<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeClusterSecurityGroups']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeClusterSecurityGroups']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=DescribeClusterSecurityGroups']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeClusterSecurityGroups']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionDescribeClusterSecurityGroupsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeClusterSecurityGroups']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=DescribeClusterSecurityGroups']['post']>[0]
        options: Parameters<(typeof client)['#Action=DescribeClusterSecurityGroups']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=DescribeClusterSecurityGroups']['post']>[0]
            options: Parameters<(typeof client)['#Action=DescribeClusterSecurityGroups']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=DescribeClusterSecurityGroups'].post(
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

export function getGetActionDescribeClusterSnapshotsKey(
  options: Parameters<(typeof client)['#Action=DescribeClusterSnapshots']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DescribeClusterSnapshots', '/#Action=DescribeClusterSnapshots', keyArgs] as const
}

export function useGetActionDescribeClusterSnapshots<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeClusterSnapshots']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeClusterSnapshots']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DescribeClusterSnapshots']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDescribeClusterSnapshotsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeClusterSnapshots']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=DescribeClusterSnapshots'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionDescribeClusterSnapshots<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeClusterSnapshots']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeClusterSnapshots']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DescribeClusterSnapshots']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDescribeClusterSnapshotsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeClusterSnapshots']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=DescribeClusterSnapshots'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionDescribeClusterSnapshotsKey() {
  return ['#Action=DescribeClusterSnapshots', '/#Action=DescribeClusterSnapshots', 'POST'] as const
}

export function usePostActionDescribeClusterSnapshots<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeClusterSnapshots']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeClusterSnapshots']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=DescribeClusterSnapshots']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeClusterSnapshots']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionDescribeClusterSnapshotsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeClusterSnapshots']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=DescribeClusterSnapshots']['post']>[0]
        options: Parameters<(typeof client)['#Action=DescribeClusterSnapshots']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=DescribeClusterSnapshots']['post']>[0]
            options: Parameters<(typeof client)['#Action=DescribeClusterSnapshots']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=DescribeClusterSnapshots'].post(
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

export function getGetActionDescribeClusterSubnetGroupsKey(
  options: Parameters<(typeof client)['#Action=DescribeClusterSubnetGroups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DescribeClusterSubnetGroups',
    '/#Action=DescribeClusterSubnetGroups',
    keyArgs,
  ] as const
}

export function useGetActionDescribeClusterSubnetGroups<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeClusterSubnetGroups']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeClusterSubnetGroups']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DescribeClusterSubnetGroups']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDescribeClusterSubnetGroupsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeClusterSubnetGroups']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=DescribeClusterSubnetGroups'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionDescribeClusterSubnetGroups<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeClusterSubnetGroups']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeClusterSubnetGroups']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DescribeClusterSubnetGroups']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDescribeClusterSubnetGroupsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeClusterSubnetGroups']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=DescribeClusterSubnetGroups'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionDescribeClusterSubnetGroupsKey() {
  return [
    '#Action=DescribeClusterSubnetGroups',
    '/#Action=DescribeClusterSubnetGroups',
    'POST',
  ] as const
}

export function usePostActionDescribeClusterSubnetGroups<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeClusterSubnetGroups']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeClusterSubnetGroups']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=DescribeClusterSubnetGroups']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeClusterSubnetGroups']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionDescribeClusterSubnetGroupsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeClusterSubnetGroups']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=DescribeClusterSubnetGroups']['post']>[0]
        options: Parameters<(typeof client)['#Action=DescribeClusterSubnetGroups']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=DescribeClusterSubnetGroups']['post']>[0]
            options: Parameters<(typeof client)['#Action=DescribeClusterSubnetGroups']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=DescribeClusterSubnetGroups'].post(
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

export function getGetActionDescribeClusterTracksKey(
  options: Parameters<(typeof client)['#Action=DescribeClusterTracks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DescribeClusterTracks', '/#Action=DescribeClusterTracks', keyArgs] as const
}

export function useGetActionDescribeClusterTracks<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeClusterTracks']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeClusterTracks']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DescribeClusterTracks']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDescribeClusterTracksKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeClusterTracks']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=DescribeClusterTracks'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionDescribeClusterTracks<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeClusterTracks']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeClusterTracks']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DescribeClusterTracks']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDescribeClusterTracksKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeClusterTracks']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=DescribeClusterTracks'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionDescribeClusterTracksKey() {
  return ['#Action=DescribeClusterTracks', '/#Action=DescribeClusterTracks', 'POST'] as const
}

export function usePostActionDescribeClusterTracks<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeClusterTracks']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeClusterTracks']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=DescribeClusterTracks']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeClusterTracks']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionDescribeClusterTracksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeClusterTracks']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=DescribeClusterTracks']['post']>[0]
        options: Parameters<(typeof client)['#Action=DescribeClusterTracks']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=DescribeClusterTracks']['post']>[0]
            options: Parameters<(typeof client)['#Action=DescribeClusterTracks']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=DescribeClusterTracks'].post(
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

export function getGetActionDescribeClusterVersionsKey(
  options: Parameters<(typeof client)['#Action=DescribeClusterVersions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DescribeClusterVersions', '/#Action=DescribeClusterVersions', keyArgs] as const
}

export function useGetActionDescribeClusterVersions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeClusterVersions']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeClusterVersions']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DescribeClusterVersions']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDescribeClusterVersionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeClusterVersions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=DescribeClusterVersions'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionDescribeClusterVersions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeClusterVersions']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeClusterVersions']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DescribeClusterVersions']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDescribeClusterVersionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeClusterVersions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=DescribeClusterVersions'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionDescribeClusterVersionsKey() {
  return ['#Action=DescribeClusterVersions', '/#Action=DescribeClusterVersions', 'POST'] as const
}

export function usePostActionDescribeClusterVersions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeClusterVersions']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeClusterVersions']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=DescribeClusterVersions']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeClusterVersions']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionDescribeClusterVersionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeClusterVersions']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=DescribeClusterVersions']['post']>[0]
        options: Parameters<(typeof client)['#Action=DescribeClusterVersions']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=DescribeClusterVersions']['post']>[0]
            options: Parameters<(typeof client)['#Action=DescribeClusterVersions']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=DescribeClusterVersions'].post(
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

export function getGetActionDescribeClustersKey(
  options: Parameters<(typeof client)['#Action=DescribeClusters']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DescribeClusters', '/#Action=DescribeClusters', keyArgs] as const
}

export function useGetActionDescribeClusters<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeClusters']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeClusters']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DescribeClusters']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDescribeClustersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeClusters']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=DescribeClusters'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionDescribeClusters<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeClusters']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeClusters']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DescribeClusters']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDescribeClustersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeClusters']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=DescribeClusters'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionDescribeClustersKey() {
  return ['#Action=DescribeClusters', '/#Action=DescribeClusters', 'POST'] as const
}

export function usePostActionDescribeClusters<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeClusters']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeClusters']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=DescribeClusters']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeClusters']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionDescribeClustersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeClusters']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=DescribeClusters']['post']>[0]
        options: Parameters<(typeof client)['#Action=DescribeClusters']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=DescribeClusters']['post']>[0]
            options: Parameters<(typeof client)['#Action=DescribeClusters']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=DescribeClusters'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetActionDescribeDataSharesKey(
  options: Parameters<(typeof client)['#Action=DescribeDataShares']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DescribeDataShares', '/#Action=DescribeDataShares', keyArgs] as const
}

export function useGetActionDescribeDataShares<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeDataShares']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeDataShares']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DescribeDataShares']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDescribeDataSharesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeDataShares']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=DescribeDataShares'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionDescribeDataShares<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeDataShares']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeDataShares']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DescribeDataShares']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDescribeDataSharesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeDataShares']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=DescribeDataShares'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionDescribeDataSharesKey() {
  return ['#Action=DescribeDataShares', '/#Action=DescribeDataShares', 'POST'] as const
}

export function usePostActionDescribeDataShares<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeDataShares']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeDataShares']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=DescribeDataShares']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeDataShares']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionDescribeDataSharesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeDataShares']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=DescribeDataShares']['post']>[0]
        options: Parameters<(typeof client)['#Action=DescribeDataShares']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=DescribeDataShares']['post']>[0]
            options: Parameters<(typeof client)['#Action=DescribeDataShares']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=DescribeDataShares'].post(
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

export function getGetActionDescribeDataSharesForConsumerKey(
  options: Parameters<(typeof client)['#Action=DescribeDataSharesForConsumer']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DescribeDataSharesForConsumer',
    '/#Action=DescribeDataSharesForConsumer',
    keyArgs,
  ] as const
}

export function useGetActionDescribeDataSharesForConsumer<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeDataSharesForConsumer']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeDataSharesForConsumer']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DescribeDataSharesForConsumer']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDescribeDataSharesForConsumerKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeDataSharesForConsumer']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=DescribeDataSharesForConsumer'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionDescribeDataSharesForConsumer<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeDataSharesForConsumer']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeDataSharesForConsumer']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DescribeDataSharesForConsumer']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDescribeDataSharesForConsumerKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeDataSharesForConsumer']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=DescribeDataSharesForConsumer'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionDescribeDataSharesForConsumerKey() {
  return [
    '#Action=DescribeDataSharesForConsumer',
    '/#Action=DescribeDataSharesForConsumer',
    'POST',
  ] as const
}

export function usePostActionDescribeDataSharesForConsumer<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeDataSharesForConsumer']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeDataSharesForConsumer']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=DescribeDataSharesForConsumer']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeDataSharesForConsumer']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionDescribeDataSharesForConsumerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeDataSharesForConsumer']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=DescribeDataSharesForConsumer']['post']>[0]
        options: Parameters<(typeof client)['#Action=DescribeDataSharesForConsumer']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=DescribeDataSharesForConsumer']['post']>[0]
            options: Parameters<(typeof client)['#Action=DescribeDataSharesForConsumer']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=DescribeDataSharesForConsumer'].post(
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

export function getGetActionDescribeDataSharesForProducerKey(
  options: Parameters<(typeof client)['#Action=DescribeDataSharesForProducer']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DescribeDataSharesForProducer',
    '/#Action=DescribeDataSharesForProducer',
    keyArgs,
  ] as const
}

export function useGetActionDescribeDataSharesForProducer<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeDataSharesForProducer']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeDataSharesForProducer']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DescribeDataSharesForProducer']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDescribeDataSharesForProducerKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeDataSharesForProducer']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=DescribeDataSharesForProducer'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionDescribeDataSharesForProducer<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeDataSharesForProducer']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeDataSharesForProducer']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DescribeDataSharesForProducer']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDescribeDataSharesForProducerKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeDataSharesForProducer']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=DescribeDataSharesForProducer'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionDescribeDataSharesForProducerKey() {
  return [
    '#Action=DescribeDataSharesForProducer',
    '/#Action=DescribeDataSharesForProducer',
    'POST',
  ] as const
}

export function usePostActionDescribeDataSharesForProducer<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeDataSharesForProducer']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeDataSharesForProducer']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=DescribeDataSharesForProducer']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeDataSharesForProducer']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionDescribeDataSharesForProducerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeDataSharesForProducer']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=DescribeDataSharesForProducer']['post']>[0]
        options: Parameters<(typeof client)['#Action=DescribeDataSharesForProducer']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=DescribeDataSharesForProducer']['post']>[0]
            options: Parameters<(typeof client)['#Action=DescribeDataSharesForProducer']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=DescribeDataSharesForProducer'].post(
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

export function getGetActionDescribeDefaultClusterParametersKey(
  options: Parameters<(typeof client)['#Action=DescribeDefaultClusterParameters']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DescribeDefaultClusterParameters',
    '/#Action=DescribeDefaultClusterParameters',
    keyArgs,
  ] as const
}

export function useGetActionDescribeDefaultClusterParameters<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DescribeDefaultClusterParameters']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeDefaultClusterParameters']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DescribeDefaultClusterParameters']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDescribeDefaultClusterParametersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeDefaultClusterParameters']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=DescribeDefaultClusterParameters'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionDescribeDefaultClusterParameters<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DescribeDefaultClusterParameters']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeDefaultClusterParameters']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DescribeDefaultClusterParameters']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDescribeDefaultClusterParametersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeDefaultClusterParameters']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=DescribeDefaultClusterParameters'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionDescribeDefaultClusterParametersKey() {
  return [
    '#Action=DescribeDefaultClusterParameters',
    '/#Action=DescribeDefaultClusterParameters',
    'POST',
  ] as const
}

export function usePostActionDescribeDefaultClusterParameters<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DescribeDefaultClusterParameters']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeDefaultClusterParameters']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=DescribeDefaultClusterParameters']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeDefaultClusterParameters']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionDescribeDefaultClusterParametersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeDefaultClusterParameters']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=DescribeDefaultClusterParameters']['post']>[0]
        options: Parameters<(typeof client)['#Action=DescribeDefaultClusterParameters']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=DescribeDefaultClusterParameters']['post']>[0]
            options: Parameters<
              (typeof client)['#Action=DescribeDefaultClusterParameters']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=DescribeDefaultClusterParameters'].post(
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

export function getGetActionDescribeEndpointAccessKey(
  options: Parameters<(typeof client)['#Action=DescribeEndpointAccess']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DescribeEndpointAccess', '/#Action=DescribeEndpointAccess', keyArgs] as const
}

export function useGetActionDescribeEndpointAccess<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeEndpointAccess']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeEndpointAccess']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DescribeEndpointAccess']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDescribeEndpointAccessKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeEndpointAccess']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=DescribeEndpointAccess'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionDescribeEndpointAccess<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeEndpointAccess']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeEndpointAccess']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DescribeEndpointAccess']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDescribeEndpointAccessKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeEndpointAccess']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=DescribeEndpointAccess'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionDescribeEndpointAccessKey() {
  return ['#Action=DescribeEndpointAccess', '/#Action=DescribeEndpointAccess', 'POST'] as const
}

export function usePostActionDescribeEndpointAccess<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeEndpointAccess']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeEndpointAccess']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=DescribeEndpointAccess']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeEndpointAccess']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionDescribeEndpointAccessKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeEndpointAccess']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=DescribeEndpointAccess']['post']>[0]
        options: Parameters<(typeof client)['#Action=DescribeEndpointAccess']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=DescribeEndpointAccess']['post']>[0]
            options: Parameters<(typeof client)['#Action=DescribeEndpointAccess']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=DescribeEndpointAccess'].post(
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

export function getGetActionDescribeEndpointAuthorizationKey(
  options: Parameters<(typeof client)['#Action=DescribeEndpointAuthorization']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DescribeEndpointAuthorization',
    '/#Action=DescribeEndpointAuthorization',
    keyArgs,
  ] as const
}

export function useGetActionDescribeEndpointAuthorization<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeEndpointAuthorization']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeEndpointAuthorization']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DescribeEndpointAuthorization']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDescribeEndpointAuthorizationKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeEndpointAuthorization']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=DescribeEndpointAuthorization'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionDescribeEndpointAuthorization<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeEndpointAuthorization']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeEndpointAuthorization']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DescribeEndpointAuthorization']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDescribeEndpointAuthorizationKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeEndpointAuthorization']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=DescribeEndpointAuthorization'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionDescribeEndpointAuthorizationKey() {
  return [
    '#Action=DescribeEndpointAuthorization',
    '/#Action=DescribeEndpointAuthorization',
    'POST',
  ] as const
}

export function usePostActionDescribeEndpointAuthorization<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeEndpointAuthorization']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeEndpointAuthorization']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=DescribeEndpointAuthorization']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeEndpointAuthorization']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionDescribeEndpointAuthorizationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeEndpointAuthorization']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=DescribeEndpointAuthorization']['post']>[0]
        options: Parameters<(typeof client)['#Action=DescribeEndpointAuthorization']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=DescribeEndpointAuthorization']['post']>[0]
            options: Parameters<(typeof client)['#Action=DescribeEndpointAuthorization']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=DescribeEndpointAuthorization'].post(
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

export function getGetActionDescribeEventCategoriesKey(
  options: Parameters<(typeof client)['#Action=DescribeEventCategories']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DescribeEventCategories', '/#Action=DescribeEventCategories', keyArgs] as const
}

export function useGetActionDescribeEventCategories<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeEventCategories']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeEventCategories']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DescribeEventCategories']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDescribeEventCategoriesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeEventCategories']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=DescribeEventCategories'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionDescribeEventCategories<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeEventCategories']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeEventCategories']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DescribeEventCategories']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDescribeEventCategoriesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeEventCategories']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=DescribeEventCategories'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionDescribeEventCategoriesKey() {
  return ['#Action=DescribeEventCategories', '/#Action=DescribeEventCategories', 'POST'] as const
}

export function usePostActionDescribeEventCategories<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeEventCategories']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeEventCategories']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=DescribeEventCategories']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeEventCategories']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionDescribeEventCategoriesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeEventCategories']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=DescribeEventCategories']['post']>[0]
        options: Parameters<(typeof client)['#Action=DescribeEventCategories']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=DescribeEventCategories']['post']>[0]
            options: Parameters<(typeof client)['#Action=DescribeEventCategories']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=DescribeEventCategories'].post(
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

export function getGetActionDescribeEventSubscriptionsKey(
  options: Parameters<(typeof client)['#Action=DescribeEventSubscriptions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DescribeEventSubscriptions',
    '/#Action=DescribeEventSubscriptions',
    keyArgs,
  ] as const
}

export function useGetActionDescribeEventSubscriptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeEventSubscriptions']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeEventSubscriptions']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DescribeEventSubscriptions']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDescribeEventSubscriptionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeEventSubscriptions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=DescribeEventSubscriptions'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionDescribeEventSubscriptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeEventSubscriptions']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeEventSubscriptions']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DescribeEventSubscriptions']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDescribeEventSubscriptionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeEventSubscriptions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=DescribeEventSubscriptions'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionDescribeEventSubscriptionsKey() {
  return [
    '#Action=DescribeEventSubscriptions',
    '/#Action=DescribeEventSubscriptions',
    'POST',
  ] as const
}

export function usePostActionDescribeEventSubscriptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeEventSubscriptions']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeEventSubscriptions']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=DescribeEventSubscriptions']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeEventSubscriptions']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionDescribeEventSubscriptionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeEventSubscriptions']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=DescribeEventSubscriptions']['post']>[0]
        options: Parameters<(typeof client)['#Action=DescribeEventSubscriptions']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=DescribeEventSubscriptions']['post']>[0]
            options: Parameters<(typeof client)['#Action=DescribeEventSubscriptions']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=DescribeEventSubscriptions'].post(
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

export function getGetActionDescribeEventsKey(
  options: Parameters<(typeof client)['#Action=DescribeEvents']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DescribeEvents', '/#Action=DescribeEvents', keyArgs] as const
}

export function useGetActionDescribeEvents<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeEvents']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeEvents']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DescribeEvents']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDescribeEventsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeEvents']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=DescribeEvents'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionDescribeEvents<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeEvents']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeEvents']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DescribeEvents']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDescribeEventsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeEvents']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=DescribeEvents'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionDescribeEventsKey() {
  return ['#Action=DescribeEvents', '/#Action=DescribeEvents', 'POST'] as const
}

export function usePostActionDescribeEvents<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeEvents']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeEvents']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=DescribeEvents']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeEvents']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionDescribeEventsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeEvents']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=DescribeEvents']['post']>[0]
        options: Parameters<(typeof client)['#Action=DescribeEvents']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=DescribeEvents']['post']>[0]
            options: Parameters<(typeof client)['#Action=DescribeEvents']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=DescribeEvents'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetActionDescribeHsmClientCertificatesKey(
  options: Parameters<(typeof client)['#Action=DescribeHsmClientCertificates']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DescribeHsmClientCertificates',
    '/#Action=DescribeHsmClientCertificates',
    keyArgs,
  ] as const
}

export function useGetActionDescribeHsmClientCertificates<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeHsmClientCertificates']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeHsmClientCertificates']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DescribeHsmClientCertificates']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDescribeHsmClientCertificatesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeHsmClientCertificates']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=DescribeHsmClientCertificates'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionDescribeHsmClientCertificates<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeHsmClientCertificates']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeHsmClientCertificates']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DescribeHsmClientCertificates']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDescribeHsmClientCertificatesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeHsmClientCertificates']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=DescribeHsmClientCertificates'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionDescribeHsmClientCertificatesKey() {
  return [
    '#Action=DescribeHsmClientCertificates',
    '/#Action=DescribeHsmClientCertificates',
    'POST',
  ] as const
}

export function usePostActionDescribeHsmClientCertificates<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeHsmClientCertificates']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeHsmClientCertificates']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=DescribeHsmClientCertificates']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeHsmClientCertificates']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionDescribeHsmClientCertificatesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeHsmClientCertificates']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=DescribeHsmClientCertificates']['post']>[0]
        options: Parameters<(typeof client)['#Action=DescribeHsmClientCertificates']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=DescribeHsmClientCertificates']['post']>[0]
            options: Parameters<(typeof client)['#Action=DescribeHsmClientCertificates']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=DescribeHsmClientCertificates'].post(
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

export function getGetActionDescribeHsmConfigurationsKey(
  options: Parameters<(typeof client)['#Action=DescribeHsmConfigurations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DescribeHsmConfigurations',
    '/#Action=DescribeHsmConfigurations',
    keyArgs,
  ] as const
}

export function useGetActionDescribeHsmConfigurations<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeHsmConfigurations']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeHsmConfigurations']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DescribeHsmConfigurations']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDescribeHsmConfigurationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeHsmConfigurations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=DescribeHsmConfigurations'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionDescribeHsmConfigurations<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeHsmConfigurations']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeHsmConfigurations']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DescribeHsmConfigurations']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDescribeHsmConfigurationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeHsmConfigurations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=DescribeHsmConfigurations'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionDescribeHsmConfigurationsKey() {
  return [
    '#Action=DescribeHsmConfigurations',
    '/#Action=DescribeHsmConfigurations',
    'POST',
  ] as const
}

export function usePostActionDescribeHsmConfigurations<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeHsmConfigurations']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeHsmConfigurations']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=DescribeHsmConfigurations']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeHsmConfigurations']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionDescribeHsmConfigurationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeHsmConfigurations']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=DescribeHsmConfigurations']['post']>[0]
        options: Parameters<(typeof client)['#Action=DescribeHsmConfigurations']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=DescribeHsmConfigurations']['post']>[0]
            options: Parameters<(typeof client)['#Action=DescribeHsmConfigurations']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=DescribeHsmConfigurations'].post(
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

export function getGetActionDescribeLoggingStatusKey(
  options: Parameters<(typeof client)['#Action=DescribeLoggingStatus']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DescribeLoggingStatus', '/#Action=DescribeLoggingStatus', keyArgs] as const
}

export function useGetActionDescribeLoggingStatus<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeLoggingStatus']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeLoggingStatus']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DescribeLoggingStatus']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDescribeLoggingStatusKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeLoggingStatus']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=DescribeLoggingStatus'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionDescribeLoggingStatus<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeLoggingStatus']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeLoggingStatus']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DescribeLoggingStatus']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDescribeLoggingStatusKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeLoggingStatus']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=DescribeLoggingStatus'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionDescribeLoggingStatusKey() {
  return ['#Action=DescribeLoggingStatus', '/#Action=DescribeLoggingStatus', 'POST'] as const
}

export function usePostActionDescribeLoggingStatus<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeLoggingStatus']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeLoggingStatus']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=DescribeLoggingStatus']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeLoggingStatus']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionDescribeLoggingStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeLoggingStatus']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=DescribeLoggingStatus']['post']>[0]
        options: Parameters<(typeof client)['#Action=DescribeLoggingStatus']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=DescribeLoggingStatus']['post']>[0]
            options: Parameters<(typeof client)['#Action=DescribeLoggingStatus']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=DescribeLoggingStatus'].post(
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

export function getGetActionDescribeNodeConfigurationOptionsKey(
  options: Parameters<(typeof client)['#Action=DescribeNodeConfigurationOptions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DescribeNodeConfigurationOptions',
    '/#Action=DescribeNodeConfigurationOptions',
    keyArgs,
  ] as const
}

export function useGetActionDescribeNodeConfigurationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DescribeNodeConfigurationOptions']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeNodeConfigurationOptions']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DescribeNodeConfigurationOptions']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDescribeNodeConfigurationOptionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeNodeConfigurationOptions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=DescribeNodeConfigurationOptions'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionDescribeNodeConfigurationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DescribeNodeConfigurationOptions']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeNodeConfigurationOptions']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DescribeNodeConfigurationOptions']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDescribeNodeConfigurationOptionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeNodeConfigurationOptions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=DescribeNodeConfigurationOptions'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionDescribeNodeConfigurationOptionsKey() {
  return [
    '#Action=DescribeNodeConfigurationOptions',
    '/#Action=DescribeNodeConfigurationOptions',
    'POST',
  ] as const
}

export function usePostActionDescribeNodeConfigurationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DescribeNodeConfigurationOptions']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeNodeConfigurationOptions']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=DescribeNodeConfigurationOptions']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeNodeConfigurationOptions']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionDescribeNodeConfigurationOptionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeNodeConfigurationOptions']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=DescribeNodeConfigurationOptions']['post']>[0]
        options: Parameters<(typeof client)['#Action=DescribeNodeConfigurationOptions']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=DescribeNodeConfigurationOptions']['post']>[0]
            options: Parameters<
              (typeof client)['#Action=DescribeNodeConfigurationOptions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=DescribeNodeConfigurationOptions'].post(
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

export function getGetActionDescribeOrderableClusterOptionsKey(
  options: Parameters<(typeof client)['#Action=DescribeOrderableClusterOptions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DescribeOrderableClusterOptions',
    '/#Action=DescribeOrderableClusterOptions',
    keyArgs,
  ] as const
}

export function useGetActionDescribeOrderableClusterOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeOrderableClusterOptions']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeOrderableClusterOptions']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DescribeOrderableClusterOptions']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDescribeOrderableClusterOptionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeOrderableClusterOptions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=DescribeOrderableClusterOptions'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionDescribeOrderableClusterOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeOrderableClusterOptions']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeOrderableClusterOptions']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DescribeOrderableClusterOptions']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDescribeOrderableClusterOptionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeOrderableClusterOptions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=DescribeOrderableClusterOptions'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionDescribeOrderableClusterOptionsKey() {
  return [
    '#Action=DescribeOrderableClusterOptions',
    '/#Action=DescribeOrderableClusterOptions',
    'POST',
  ] as const
}

export function usePostActionDescribeOrderableClusterOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DescribeOrderableClusterOptions']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeOrderableClusterOptions']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=DescribeOrderableClusterOptions']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeOrderableClusterOptions']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionDescribeOrderableClusterOptionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeOrderableClusterOptions']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=DescribeOrderableClusterOptions']['post']>[0]
        options: Parameters<(typeof client)['#Action=DescribeOrderableClusterOptions']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=DescribeOrderableClusterOptions']['post']>[0]
            options: Parameters<
              (typeof client)['#Action=DescribeOrderableClusterOptions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=DescribeOrderableClusterOptions'].post(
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

export function getGetActionDescribePartnersKey(
  options: Parameters<(typeof client)['#Action=DescribePartners']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DescribePartners', '/#Action=DescribePartners', keyArgs] as const
}

export function useGetActionDescribePartners<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribePartners']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribePartners']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DescribePartners']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDescribePartnersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribePartners']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=DescribePartners'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionDescribePartners<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribePartners']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribePartners']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DescribePartners']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDescribePartnersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribePartners']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=DescribePartners'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionDescribePartnersKey() {
  return ['#Action=DescribePartners', '/#Action=DescribePartners', 'POST'] as const
}

export function usePostActionDescribePartners<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribePartners']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribePartners']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=DescribePartners']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribePartners']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionDescribePartnersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribePartners']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=DescribePartners']['post']>[0]
        options: Parameters<(typeof client)['#Action=DescribePartners']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=DescribePartners']['post']>[0]
            options: Parameters<(typeof client)['#Action=DescribePartners']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=DescribePartners'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetActionDescribeReservedNodeExchangeStatusKey(
  options: Parameters<(typeof client)['#Action=DescribeReservedNodeExchangeStatus']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DescribeReservedNodeExchangeStatus',
    '/#Action=DescribeReservedNodeExchangeStatus',
    keyArgs,
  ] as const
}

export function useGetActionDescribeReservedNodeExchangeStatus<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DescribeReservedNodeExchangeStatus']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeReservedNodeExchangeStatus']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DescribeReservedNodeExchangeStatus']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDescribeReservedNodeExchangeStatusKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeReservedNodeExchangeStatus']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=DescribeReservedNodeExchangeStatus'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionDescribeReservedNodeExchangeStatus<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DescribeReservedNodeExchangeStatus']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeReservedNodeExchangeStatus']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DescribeReservedNodeExchangeStatus']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDescribeReservedNodeExchangeStatusKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeReservedNodeExchangeStatus']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=DescribeReservedNodeExchangeStatus'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionDescribeReservedNodeExchangeStatusKey() {
  return [
    '#Action=DescribeReservedNodeExchangeStatus',
    '/#Action=DescribeReservedNodeExchangeStatus',
    'POST',
  ] as const
}

export function usePostActionDescribeReservedNodeExchangeStatus<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DescribeReservedNodeExchangeStatus']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeReservedNodeExchangeStatus']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=DescribeReservedNodeExchangeStatus']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeReservedNodeExchangeStatus']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionDescribeReservedNodeExchangeStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeReservedNodeExchangeStatus']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=DescribeReservedNodeExchangeStatus']['post']>[0]
        options: Parameters<
          (typeof client)['#Action=DescribeReservedNodeExchangeStatus']['post']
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
              (typeof client)['#Action=DescribeReservedNodeExchangeStatus']['post']
            >[0]
            options: Parameters<
              (typeof client)['#Action=DescribeReservedNodeExchangeStatus']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=DescribeReservedNodeExchangeStatus'].post(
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

export function getGetActionDescribeReservedNodeOfferingsKey(
  options: Parameters<(typeof client)['#Action=DescribeReservedNodeOfferings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DescribeReservedNodeOfferings',
    '/#Action=DescribeReservedNodeOfferings',
    keyArgs,
  ] as const
}

export function useGetActionDescribeReservedNodeOfferings<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeReservedNodeOfferings']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeReservedNodeOfferings']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DescribeReservedNodeOfferings']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDescribeReservedNodeOfferingsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeReservedNodeOfferings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=DescribeReservedNodeOfferings'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionDescribeReservedNodeOfferings<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeReservedNodeOfferings']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeReservedNodeOfferings']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DescribeReservedNodeOfferings']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDescribeReservedNodeOfferingsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeReservedNodeOfferings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=DescribeReservedNodeOfferings'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionDescribeReservedNodeOfferingsKey() {
  return [
    '#Action=DescribeReservedNodeOfferings',
    '/#Action=DescribeReservedNodeOfferings',
    'POST',
  ] as const
}

export function usePostActionDescribeReservedNodeOfferings<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeReservedNodeOfferings']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeReservedNodeOfferings']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=DescribeReservedNodeOfferings']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeReservedNodeOfferings']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionDescribeReservedNodeOfferingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeReservedNodeOfferings']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=DescribeReservedNodeOfferings']['post']>[0]
        options: Parameters<(typeof client)['#Action=DescribeReservedNodeOfferings']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=DescribeReservedNodeOfferings']['post']>[0]
            options: Parameters<(typeof client)['#Action=DescribeReservedNodeOfferings']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=DescribeReservedNodeOfferings'].post(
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

export function getGetActionDescribeReservedNodesKey(
  options: Parameters<(typeof client)['#Action=DescribeReservedNodes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DescribeReservedNodes', '/#Action=DescribeReservedNodes', keyArgs] as const
}

export function useGetActionDescribeReservedNodes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeReservedNodes']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeReservedNodes']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DescribeReservedNodes']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDescribeReservedNodesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeReservedNodes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=DescribeReservedNodes'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionDescribeReservedNodes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeReservedNodes']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeReservedNodes']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DescribeReservedNodes']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDescribeReservedNodesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeReservedNodes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=DescribeReservedNodes'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionDescribeReservedNodesKey() {
  return ['#Action=DescribeReservedNodes', '/#Action=DescribeReservedNodes', 'POST'] as const
}

export function usePostActionDescribeReservedNodes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeReservedNodes']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeReservedNodes']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=DescribeReservedNodes']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeReservedNodes']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionDescribeReservedNodesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeReservedNodes']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=DescribeReservedNodes']['post']>[0]
        options: Parameters<(typeof client)['#Action=DescribeReservedNodes']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=DescribeReservedNodes']['post']>[0]
            options: Parameters<(typeof client)['#Action=DescribeReservedNodes']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=DescribeReservedNodes'].post(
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

export function getGetActionDescribeResizeKey(
  options: Parameters<(typeof client)['#Action=DescribeResize']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DescribeResize', '/#Action=DescribeResize', keyArgs] as const
}

export function useGetActionDescribeResize<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeResize']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeResize']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DescribeResize']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDescribeResizeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeResize']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=DescribeResize'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionDescribeResize<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeResize']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeResize']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DescribeResize']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDescribeResizeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeResize']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=DescribeResize'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionDescribeResizeKey() {
  return ['#Action=DescribeResize', '/#Action=DescribeResize', 'POST'] as const
}

export function usePostActionDescribeResize<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeResize']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeResize']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=DescribeResize']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeResize']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionDescribeResizeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeResize']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=DescribeResize']['post']>[0]
        options: Parameters<(typeof client)['#Action=DescribeResize']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=DescribeResize']['post']>[0]
            options: Parameters<(typeof client)['#Action=DescribeResize']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=DescribeResize'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetActionDescribeScheduledActionsKey(
  options: Parameters<(typeof client)['#Action=DescribeScheduledActions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DescribeScheduledActions', '/#Action=DescribeScheduledActions', keyArgs] as const
}

export function useGetActionDescribeScheduledActions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeScheduledActions']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeScheduledActions']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DescribeScheduledActions']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDescribeScheduledActionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeScheduledActions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=DescribeScheduledActions'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionDescribeScheduledActions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeScheduledActions']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeScheduledActions']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DescribeScheduledActions']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDescribeScheduledActionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeScheduledActions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=DescribeScheduledActions'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionDescribeScheduledActionsKey() {
  return ['#Action=DescribeScheduledActions', '/#Action=DescribeScheduledActions', 'POST'] as const
}

export function usePostActionDescribeScheduledActions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeScheduledActions']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeScheduledActions']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=DescribeScheduledActions']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeScheduledActions']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionDescribeScheduledActionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeScheduledActions']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=DescribeScheduledActions']['post']>[0]
        options: Parameters<(typeof client)['#Action=DescribeScheduledActions']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=DescribeScheduledActions']['post']>[0]
            options: Parameters<(typeof client)['#Action=DescribeScheduledActions']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=DescribeScheduledActions'].post(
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

export function getGetActionDescribeSnapshotCopyGrantsKey(
  options: Parameters<(typeof client)['#Action=DescribeSnapshotCopyGrants']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DescribeSnapshotCopyGrants',
    '/#Action=DescribeSnapshotCopyGrants',
    keyArgs,
  ] as const
}

export function useGetActionDescribeSnapshotCopyGrants<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeSnapshotCopyGrants']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeSnapshotCopyGrants']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DescribeSnapshotCopyGrants']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDescribeSnapshotCopyGrantsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeSnapshotCopyGrants']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=DescribeSnapshotCopyGrants'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionDescribeSnapshotCopyGrants<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeSnapshotCopyGrants']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeSnapshotCopyGrants']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DescribeSnapshotCopyGrants']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDescribeSnapshotCopyGrantsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeSnapshotCopyGrants']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=DescribeSnapshotCopyGrants'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionDescribeSnapshotCopyGrantsKey() {
  return [
    '#Action=DescribeSnapshotCopyGrants',
    '/#Action=DescribeSnapshotCopyGrants',
    'POST',
  ] as const
}

export function usePostActionDescribeSnapshotCopyGrants<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeSnapshotCopyGrants']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeSnapshotCopyGrants']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=DescribeSnapshotCopyGrants']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeSnapshotCopyGrants']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionDescribeSnapshotCopyGrantsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeSnapshotCopyGrants']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=DescribeSnapshotCopyGrants']['post']>[0]
        options: Parameters<(typeof client)['#Action=DescribeSnapshotCopyGrants']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=DescribeSnapshotCopyGrants']['post']>[0]
            options: Parameters<(typeof client)['#Action=DescribeSnapshotCopyGrants']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=DescribeSnapshotCopyGrants'].post(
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

export function getGetActionDescribeSnapshotSchedulesKey(
  options: Parameters<(typeof client)['#Action=DescribeSnapshotSchedules']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DescribeSnapshotSchedules',
    '/#Action=DescribeSnapshotSchedules',
    keyArgs,
  ] as const
}

export function useGetActionDescribeSnapshotSchedules<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeSnapshotSchedules']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeSnapshotSchedules']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DescribeSnapshotSchedules']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDescribeSnapshotSchedulesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeSnapshotSchedules']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=DescribeSnapshotSchedules'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionDescribeSnapshotSchedules<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeSnapshotSchedules']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeSnapshotSchedules']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DescribeSnapshotSchedules']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDescribeSnapshotSchedulesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeSnapshotSchedules']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=DescribeSnapshotSchedules'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionDescribeSnapshotSchedulesKey() {
  return [
    '#Action=DescribeSnapshotSchedules',
    '/#Action=DescribeSnapshotSchedules',
    'POST',
  ] as const
}

export function usePostActionDescribeSnapshotSchedules<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeSnapshotSchedules']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeSnapshotSchedules']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=DescribeSnapshotSchedules']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeSnapshotSchedules']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionDescribeSnapshotSchedulesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeSnapshotSchedules']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=DescribeSnapshotSchedules']['post']>[0]
        options: Parameters<(typeof client)['#Action=DescribeSnapshotSchedules']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=DescribeSnapshotSchedules']['post']>[0]
            options: Parameters<(typeof client)['#Action=DescribeSnapshotSchedules']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=DescribeSnapshotSchedules'].post(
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

export function getGetActionDescribeStorageKey(
  options: Parameters<(typeof client)['#Action=DescribeStorage']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DescribeStorage', '/#Action=DescribeStorage', keyArgs] as const
}

export function useGetActionDescribeStorage<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeStorage']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeStorage']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DescribeStorage']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDescribeStorageKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeStorage']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=DescribeStorage'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionDescribeStorage<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeStorage']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeStorage']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DescribeStorage']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDescribeStorageKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeStorage']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=DescribeStorage'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionDescribeStorageKey() {
  return ['#Action=DescribeStorage', '/#Action=DescribeStorage', 'POST'] as const
}

export function usePostActionDescribeStorage<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeStorage']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeStorage']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client)['#Action=DescribeStorage']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeStorage']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionDescribeStorageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeStorage']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client)['#Action=DescribeStorage']['post']>[0]
        options: Parameters<(typeof client)['#Action=DescribeStorage']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client)['#Action=DescribeStorage']['post']>[0]
            options: Parameters<(typeof client)['#Action=DescribeStorage']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=DescribeStorage'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetActionDescribeTableRestoreStatusKey(
  options: Parameters<(typeof client)['#Action=DescribeTableRestoreStatus']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DescribeTableRestoreStatus',
    '/#Action=DescribeTableRestoreStatus',
    keyArgs,
  ] as const
}

export function useGetActionDescribeTableRestoreStatus<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeTableRestoreStatus']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeTableRestoreStatus']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DescribeTableRestoreStatus']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDescribeTableRestoreStatusKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeTableRestoreStatus']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=DescribeTableRestoreStatus'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionDescribeTableRestoreStatus<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeTableRestoreStatus']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeTableRestoreStatus']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DescribeTableRestoreStatus']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDescribeTableRestoreStatusKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeTableRestoreStatus']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=DescribeTableRestoreStatus'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionDescribeTableRestoreStatusKey() {
  return [
    '#Action=DescribeTableRestoreStatus',
    '/#Action=DescribeTableRestoreStatus',
    'POST',
  ] as const
}

export function usePostActionDescribeTableRestoreStatus<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeTableRestoreStatus']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeTableRestoreStatus']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=DescribeTableRestoreStatus']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeTableRestoreStatus']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionDescribeTableRestoreStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeTableRestoreStatus']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=DescribeTableRestoreStatus']['post']>[0]
        options: Parameters<(typeof client)['#Action=DescribeTableRestoreStatus']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=DescribeTableRestoreStatus']['post']>[0]
            options: Parameters<(typeof client)['#Action=DescribeTableRestoreStatus']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=DescribeTableRestoreStatus'].post(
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

export function getGetActionDescribeTagsKey(
  options: Parameters<(typeof client)['#Action=DescribeTags']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DescribeTags', '/#Action=DescribeTags', keyArgs] as const
}

export function useGetActionDescribeTags<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeTags']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeTags']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DescribeTags']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDescribeTagsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeTags']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=DescribeTags'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionDescribeTags<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeTags']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeTags']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DescribeTags']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDescribeTagsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeTags']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=DescribeTags'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionDescribeTagsKey() {
  return ['#Action=DescribeTags', '/#Action=DescribeTags', 'POST'] as const
}

export function usePostActionDescribeTags<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeTags']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeTags']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=DescribeTags']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeTags']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionDescribeTagsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeTags']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=DescribeTags']['post']>[0]
        options: Parameters<(typeof client)['#Action=DescribeTags']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=DescribeTags']['post']>[0]
            options: Parameters<(typeof client)['#Action=DescribeTags']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=DescribeTags'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetActionDescribeUsageLimitsKey(
  options: Parameters<(typeof client)['#Action=DescribeUsageLimits']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DescribeUsageLimits', '/#Action=DescribeUsageLimits', keyArgs] as const
}

export function useGetActionDescribeUsageLimits<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeUsageLimits']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeUsageLimits']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DescribeUsageLimits']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDescribeUsageLimitsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeUsageLimits']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=DescribeUsageLimits'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionDescribeUsageLimits<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeUsageLimits']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeUsageLimits']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DescribeUsageLimits']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDescribeUsageLimitsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeUsageLimits']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=DescribeUsageLimits'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionDescribeUsageLimitsKey() {
  return ['#Action=DescribeUsageLimits', '/#Action=DescribeUsageLimits', 'POST'] as const
}

export function usePostActionDescribeUsageLimits<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeUsageLimits']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeUsageLimits']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=DescribeUsageLimits']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeUsageLimits']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionDescribeUsageLimitsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DescribeUsageLimits']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=DescribeUsageLimits']['post']>[0]
        options: Parameters<(typeof client)['#Action=DescribeUsageLimits']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=DescribeUsageLimits']['post']>[0]
            options: Parameters<(typeof client)['#Action=DescribeUsageLimits']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=DescribeUsageLimits'].post(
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

export function getGetActionDisableLoggingKey(
  options: Parameters<(typeof client)['#Action=DisableLogging']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DisableLogging', '/#Action=DisableLogging', keyArgs] as const
}

export function useGetActionDisableLogging<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DisableLogging']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DisableLogging']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DisableLogging']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDisableLoggingKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DisableLogging']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=DisableLogging'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionDisableLogging<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DisableLogging']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DisableLogging']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DisableLogging']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDisableLoggingKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DisableLogging']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=DisableLogging'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionDisableLoggingKey() {
  return ['#Action=DisableLogging', '/#Action=DisableLogging', 'POST'] as const
}

export function usePostActionDisableLogging<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DisableLogging']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DisableLogging']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=DisableLogging']['post']>[0]
      options: Parameters<(typeof client)['#Action=DisableLogging']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionDisableLoggingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DisableLogging']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=DisableLogging']['post']>[0]
        options: Parameters<(typeof client)['#Action=DisableLogging']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=DisableLogging']['post']>[0]
            options: Parameters<(typeof client)['#Action=DisableLogging']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=DisableLogging'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetActionDisableSnapshotCopyKey(
  options: Parameters<(typeof client)['#Action=DisableSnapshotCopy']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DisableSnapshotCopy', '/#Action=DisableSnapshotCopy', keyArgs] as const
}

export function useGetActionDisableSnapshotCopy<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DisableSnapshotCopy']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DisableSnapshotCopy']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DisableSnapshotCopy']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDisableSnapshotCopyKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DisableSnapshotCopy']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=DisableSnapshotCopy'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionDisableSnapshotCopy<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DisableSnapshotCopy']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DisableSnapshotCopy']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DisableSnapshotCopy']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDisableSnapshotCopyKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DisableSnapshotCopy']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=DisableSnapshotCopy'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionDisableSnapshotCopyKey() {
  return ['#Action=DisableSnapshotCopy', '/#Action=DisableSnapshotCopy', 'POST'] as const
}

export function usePostActionDisableSnapshotCopy<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DisableSnapshotCopy']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DisableSnapshotCopy']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=DisableSnapshotCopy']['post']>[0]
      options: Parameters<(typeof client)['#Action=DisableSnapshotCopy']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionDisableSnapshotCopyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DisableSnapshotCopy']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=DisableSnapshotCopy']['post']>[0]
        options: Parameters<(typeof client)['#Action=DisableSnapshotCopy']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=DisableSnapshotCopy']['post']>[0]
            options: Parameters<(typeof client)['#Action=DisableSnapshotCopy']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=DisableSnapshotCopy'].post(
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

export function getGetActionDisassociateDataShareConsumerKey(
  options: Parameters<(typeof client)['#Action=DisassociateDataShareConsumer']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DisassociateDataShareConsumer',
    '/#Action=DisassociateDataShareConsumer',
    keyArgs,
  ] as const
}

export function useGetActionDisassociateDataShareConsumer<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DisassociateDataShareConsumer']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DisassociateDataShareConsumer']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DisassociateDataShareConsumer']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDisassociateDataShareConsumerKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DisassociateDataShareConsumer']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=DisassociateDataShareConsumer'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionDisassociateDataShareConsumer<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DisassociateDataShareConsumer']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DisassociateDataShareConsumer']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=DisassociateDataShareConsumer']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionDisassociateDataShareConsumerKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DisassociateDataShareConsumer']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=DisassociateDataShareConsumer'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionDisassociateDataShareConsumerKey() {
  return [
    '#Action=DisassociateDataShareConsumer',
    '/#Action=DisassociateDataShareConsumer',
    'POST',
  ] as const
}

export function usePostActionDisassociateDataShareConsumer<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DisassociateDataShareConsumer']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DisassociateDataShareConsumer']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=DisassociateDataShareConsumer']['post']>[0]
      options: Parameters<(typeof client)['#Action=DisassociateDataShareConsumer']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionDisassociateDataShareConsumerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=DisassociateDataShareConsumer']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=DisassociateDataShareConsumer']['post']>[0]
        options: Parameters<(typeof client)['#Action=DisassociateDataShareConsumer']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=DisassociateDataShareConsumer']['post']>[0]
            options: Parameters<(typeof client)['#Action=DisassociateDataShareConsumer']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=DisassociateDataShareConsumer'].post(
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

export function getGetActionEnableLoggingKey(
  options: Parameters<(typeof client)['#Action=EnableLogging']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=EnableLogging', '/#Action=EnableLogging', keyArgs] as const
}

export function useGetActionEnableLogging<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=EnableLogging']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=EnableLogging']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=EnableLogging']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionEnableLoggingKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=EnableLogging']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=EnableLogging'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionEnableLogging<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=EnableLogging']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=EnableLogging']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=EnableLogging']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionEnableLoggingKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=EnableLogging']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=EnableLogging'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionEnableLoggingKey() {
  return ['#Action=EnableLogging', '/#Action=EnableLogging', 'POST'] as const
}

export function usePostActionEnableLogging<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=EnableLogging']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=EnableLogging']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=EnableLogging']['post']>[0]
      options: Parameters<(typeof client)['#Action=EnableLogging']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionEnableLoggingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=EnableLogging']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=EnableLogging']['post']>[0]
        options: Parameters<(typeof client)['#Action=EnableLogging']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=EnableLogging']['post']>[0]
            options: Parameters<(typeof client)['#Action=EnableLogging']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=EnableLogging'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetActionEnableSnapshotCopyKey(
  options: Parameters<(typeof client)['#Action=EnableSnapshotCopy']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=EnableSnapshotCopy', '/#Action=EnableSnapshotCopy', keyArgs] as const
}

export function useGetActionEnableSnapshotCopy<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=EnableSnapshotCopy']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=EnableSnapshotCopy']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=EnableSnapshotCopy']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionEnableSnapshotCopyKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=EnableSnapshotCopy']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=EnableSnapshotCopy'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionEnableSnapshotCopy<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=EnableSnapshotCopy']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=EnableSnapshotCopy']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=EnableSnapshotCopy']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionEnableSnapshotCopyKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=EnableSnapshotCopy']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=EnableSnapshotCopy'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionEnableSnapshotCopyKey() {
  return ['#Action=EnableSnapshotCopy', '/#Action=EnableSnapshotCopy', 'POST'] as const
}

export function usePostActionEnableSnapshotCopy<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=EnableSnapshotCopy']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=EnableSnapshotCopy']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=EnableSnapshotCopy']['post']>[0]
      options: Parameters<(typeof client)['#Action=EnableSnapshotCopy']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionEnableSnapshotCopyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=EnableSnapshotCopy']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=EnableSnapshotCopy']['post']>[0]
        options: Parameters<(typeof client)['#Action=EnableSnapshotCopy']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=EnableSnapshotCopy']['post']>[0]
            options: Parameters<(typeof client)['#Action=EnableSnapshotCopy']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=EnableSnapshotCopy'].post(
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

export function getGetActionGetClusterCredentialsKey(
  options: Parameters<(typeof client)['#Action=GetClusterCredentials']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=GetClusterCredentials', '/#Action=GetClusterCredentials', keyArgs] as const
}

export function useGetActionGetClusterCredentials<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetClusterCredentials']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetClusterCredentials']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=GetClusterCredentials']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionGetClusterCredentialsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=GetClusterCredentials']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=GetClusterCredentials'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionGetClusterCredentials<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetClusterCredentials']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetClusterCredentials']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=GetClusterCredentials']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionGetClusterCredentialsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=GetClusterCredentials']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=GetClusterCredentials'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionGetClusterCredentialsKey() {
  return ['#Action=GetClusterCredentials', '/#Action=GetClusterCredentials', 'POST'] as const
}

export function usePostActionGetClusterCredentials<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetClusterCredentials']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetClusterCredentials']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=GetClusterCredentials']['post']>[0]
      options: Parameters<(typeof client)['#Action=GetClusterCredentials']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionGetClusterCredentialsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=GetClusterCredentials']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=GetClusterCredentials']['post']>[0]
        options: Parameters<(typeof client)['#Action=GetClusterCredentials']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=GetClusterCredentials']['post']>[0]
            options: Parameters<(typeof client)['#Action=GetClusterCredentials']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=GetClusterCredentials'].post(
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

export function getGetActionGetClusterCredentialsWithIAMKey(
  options: Parameters<(typeof client)['#Action=GetClusterCredentialsWithIAM']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=GetClusterCredentialsWithIAM',
    '/#Action=GetClusterCredentialsWithIAM',
    keyArgs,
  ] as const
}

export function useGetActionGetClusterCredentialsWithIAM<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetClusterCredentialsWithIAM']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetClusterCredentialsWithIAM']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=GetClusterCredentialsWithIAM']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionGetClusterCredentialsWithIAMKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=GetClusterCredentialsWithIAM']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=GetClusterCredentialsWithIAM'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionGetClusterCredentialsWithIAM<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetClusterCredentialsWithIAM']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetClusterCredentialsWithIAM']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=GetClusterCredentialsWithIAM']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionGetClusterCredentialsWithIAMKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=GetClusterCredentialsWithIAM']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=GetClusterCredentialsWithIAM'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionGetClusterCredentialsWithIAMKey() {
  return [
    '#Action=GetClusterCredentialsWithIAM',
    '/#Action=GetClusterCredentialsWithIAM',
    'POST',
  ] as const
}

export function usePostActionGetClusterCredentialsWithIAM<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetClusterCredentialsWithIAM']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetClusterCredentialsWithIAM']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=GetClusterCredentialsWithIAM']['post']>[0]
      options: Parameters<(typeof client)['#Action=GetClusterCredentialsWithIAM']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionGetClusterCredentialsWithIAMKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=GetClusterCredentialsWithIAM']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=GetClusterCredentialsWithIAM']['post']>[0]
        options: Parameters<(typeof client)['#Action=GetClusterCredentialsWithIAM']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=GetClusterCredentialsWithIAM']['post']>[0]
            options: Parameters<(typeof client)['#Action=GetClusterCredentialsWithIAM']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=GetClusterCredentialsWithIAM'].post(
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

export function getGetActionGetReservedNodeExchangeConfigurationOptionsKey(
  options: Parameters<
    (typeof client)['#Action=GetReservedNodeExchangeConfigurationOptions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=GetReservedNodeExchangeConfigurationOptions',
    '/#Action=GetReservedNodeExchangeConfigurationOptions',
    keyArgs,
  ] as const
}

export function useGetActionGetReservedNodeExchangeConfigurationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=GetReservedNodeExchangeConfigurationOptions']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#Action=GetReservedNodeExchangeConfigurationOptions']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client)['#Action=GetReservedNodeExchangeConfigurationOptions']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionGetReservedNodeExchangeConfigurationOptionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#Action=GetReservedNodeExchangeConfigurationOptions']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=GetReservedNodeExchangeConfigurationOptions'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionGetReservedNodeExchangeConfigurationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=GetReservedNodeExchangeConfigurationOptions']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#Action=GetReservedNodeExchangeConfigurationOptions']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client)['#Action=GetReservedNodeExchangeConfigurationOptions']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionGetReservedNodeExchangeConfigurationOptionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#Action=GetReservedNodeExchangeConfigurationOptions']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=GetReservedNodeExchangeConfigurationOptions'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionGetReservedNodeExchangeConfigurationOptionsKey() {
  return [
    '#Action=GetReservedNodeExchangeConfigurationOptions',
    '/#Action=GetReservedNodeExchangeConfigurationOptions',
    'POST',
  ] as const
}

export function usePostActionGetReservedNodeExchangeConfigurationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=GetReservedNodeExchangeConfigurationOptions']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#Action=GetReservedNodeExchangeConfigurationOptions']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#Action=GetReservedNodeExchangeConfigurationOptions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#Action=GetReservedNodeExchangeConfigurationOptions']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionGetReservedNodeExchangeConfigurationOptionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#Action=GetReservedNodeExchangeConfigurationOptions']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#Action=GetReservedNodeExchangeConfigurationOptions']['post']
        >[0]
        options: Parameters<
          (typeof client)['#Action=GetReservedNodeExchangeConfigurationOptions']['post']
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
              (typeof client)['#Action=GetReservedNodeExchangeConfigurationOptions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#Action=GetReservedNodeExchangeConfigurationOptions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#Action=GetReservedNodeExchangeConfigurationOptions'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetActionGetReservedNodeExchangeOfferingsKey(
  options: Parameters<(typeof client)['#Action=GetReservedNodeExchangeOfferings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=GetReservedNodeExchangeOfferings',
    '/#Action=GetReservedNodeExchangeOfferings',
    keyArgs,
  ] as const
}

export function useGetActionGetReservedNodeExchangeOfferings<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=GetReservedNodeExchangeOfferings']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetReservedNodeExchangeOfferings']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=GetReservedNodeExchangeOfferings']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionGetReservedNodeExchangeOfferingsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=GetReservedNodeExchangeOfferings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=GetReservedNodeExchangeOfferings'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionGetReservedNodeExchangeOfferings<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=GetReservedNodeExchangeOfferings']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetReservedNodeExchangeOfferings']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=GetReservedNodeExchangeOfferings']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionGetReservedNodeExchangeOfferingsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=GetReservedNodeExchangeOfferings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=GetReservedNodeExchangeOfferings'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionGetReservedNodeExchangeOfferingsKey() {
  return [
    '#Action=GetReservedNodeExchangeOfferings',
    '/#Action=GetReservedNodeExchangeOfferings',
    'POST',
  ] as const
}

export function usePostActionGetReservedNodeExchangeOfferings<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=GetReservedNodeExchangeOfferings']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetReservedNodeExchangeOfferings']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=GetReservedNodeExchangeOfferings']['post']>[0]
      options: Parameters<(typeof client)['#Action=GetReservedNodeExchangeOfferings']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionGetReservedNodeExchangeOfferingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=GetReservedNodeExchangeOfferings']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=GetReservedNodeExchangeOfferings']['post']>[0]
        options: Parameters<(typeof client)['#Action=GetReservedNodeExchangeOfferings']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=GetReservedNodeExchangeOfferings']['post']>[0]
            options: Parameters<
              (typeof client)['#Action=GetReservedNodeExchangeOfferings']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=GetReservedNodeExchangeOfferings'].post(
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

export function getGetActionModifyAquaConfigurationKey(
  options: Parameters<(typeof client)['#Action=ModifyAquaConfiguration']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ModifyAquaConfiguration', '/#Action=ModifyAquaConfiguration', keyArgs] as const
}

export function useGetActionModifyAquaConfiguration<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyAquaConfiguration']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ModifyAquaConfiguration']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=ModifyAquaConfiguration']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionModifyAquaConfigurationKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=ModifyAquaConfiguration']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=ModifyAquaConfiguration'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionModifyAquaConfiguration<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyAquaConfiguration']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ModifyAquaConfiguration']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=ModifyAquaConfiguration']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionModifyAquaConfigurationKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=ModifyAquaConfiguration']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=ModifyAquaConfiguration'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionModifyAquaConfigurationKey() {
  return ['#Action=ModifyAquaConfiguration', '/#Action=ModifyAquaConfiguration', 'POST'] as const
}

export function usePostActionModifyAquaConfiguration<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyAquaConfiguration']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ModifyAquaConfiguration']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=ModifyAquaConfiguration']['post']>[0]
      options: Parameters<(typeof client)['#Action=ModifyAquaConfiguration']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionModifyAquaConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=ModifyAquaConfiguration']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=ModifyAquaConfiguration']['post']>[0]
        options: Parameters<(typeof client)['#Action=ModifyAquaConfiguration']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=ModifyAquaConfiguration']['post']>[0]
            options: Parameters<(typeof client)['#Action=ModifyAquaConfiguration']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=ModifyAquaConfiguration'].post(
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

export function getGetActionModifyAuthenticationProfileKey(
  options: Parameters<(typeof client)['#Action=ModifyAuthenticationProfile']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=ModifyAuthenticationProfile',
    '/#Action=ModifyAuthenticationProfile',
    keyArgs,
  ] as const
}

export function useGetActionModifyAuthenticationProfile<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyAuthenticationProfile']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ModifyAuthenticationProfile']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=ModifyAuthenticationProfile']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionModifyAuthenticationProfileKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=ModifyAuthenticationProfile']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=ModifyAuthenticationProfile'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionModifyAuthenticationProfile<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyAuthenticationProfile']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ModifyAuthenticationProfile']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=ModifyAuthenticationProfile']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionModifyAuthenticationProfileKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=ModifyAuthenticationProfile']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=ModifyAuthenticationProfile'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionModifyAuthenticationProfileKey() {
  return [
    '#Action=ModifyAuthenticationProfile',
    '/#Action=ModifyAuthenticationProfile',
    'POST',
  ] as const
}

export function usePostActionModifyAuthenticationProfile<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyAuthenticationProfile']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ModifyAuthenticationProfile']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=ModifyAuthenticationProfile']['post']>[0]
      options: Parameters<(typeof client)['#Action=ModifyAuthenticationProfile']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionModifyAuthenticationProfileKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=ModifyAuthenticationProfile']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=ModifyAuthenticationProfile']['post']>[0]
        options: Parameters<(typeof client)['#Action=ModifyAuthenticationProfile']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=ModifyAuthenticationProfile']['post']>[0]
            options: Parameters<(typeof client)['#Action=ModifyAuthenticationProfile']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=ModifyAuthenticationProfile'].post(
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

export function getGetActionModifyClusterKey(
  options: Parameters<(typeof client)['#Action=ModifyCluster']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ModifyCluster', '/#Action=ModifyCluster', keyArgs] as const
}

export function useGetActionModifyCluster<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyCluster']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ModifyCluster']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=ModifyCluster']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionModifyClusterKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=ModifyCluster']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=ModifyCluster'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionModifyCluster<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyCluster']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ModifyCluster']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=ModifyCluster']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionModifyClusterKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=ModifyCluster']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=ModifyCluster'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionModifyClusterKey() {
  return ['#Action=ModifyCluster', '/#Action=ModifyCluster', 'POST'] as const
}

export function usePostActionModifyCluster<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyCluster']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ModifyCluster']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=ModifyCluster']['post']>[0]
      options: Parameters<(typeof client)['#Action=ModifyCluster']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionModifyClusterKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=ModifyCluster']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=ModifyCluster']['post']>[0]
        options: Parameters<(typeof client)['#Action=ModifyCluster']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=ModifyCluster']['post']>[0]
            options: Parameters<(typeof client)['#Action=ModifyCluster']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=ModifyCluster'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetActionModifyClusterDbRevisionKey(
  options: Parameters<(typeof client)['#Action=ModifyClusterDbRevision']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ModifyClusterDbRevision', '/#Action=ModifyClusterDbRevision', keyArgs] as const
}

export function useGetActionModifyClusterDbRevision<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyClusterDbRevision']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ModifyClusterDbRevision']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=ModifyClusterDbRevision']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionModifyClusterDbRevisionKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=ModifyClusterDbRevision']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=ModifyClusterDbRevision'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionModifyClusterDbRevision<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyClusterDbRevision']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ModifyClusterDbRevision']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=ModifyClusterDbRevision']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionModifyClusterDbRevisionKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=ModifyClusterDbRevision']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=ModifyClusterDbRevision'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionModifyClusterDbRevisionKey() {
  return ['#Action=ModifyClusterDbRevision', '/#Action=ModifyClusterDbRevision', 'POST'] as const
}

export function usePostActionModifyClusterDbRevision<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyClusterDbRevision']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ModifyClusterDbRevision']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=ModifyClusterDbRevision']['post']>[0]
      options: Parameters<(typeof client)['#Action=ModifyClusterDbRevision']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionModifyClusterDbRevisionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=ModifyClusterDbRevision']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=ModifyClusterDbRevision']['post']>[0]
        options: Parameters<(typeof client)['#Action=ModifyClusterDbRevision']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=ModifyClusterDbRevision']['post']>[0]
            options: Parameters<(typeof client)['#Action=ModifyClusterDbRevision']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=ModifyClusterDbRevision'].post(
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

export function getGetActionModifyClusterIamRolesKey(
  options: Parameters<(typeof client)['#Action=ModifyClusterIamRoles']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ModifyClusterIamRoles', '/#Action=ModifyClusterIamRoles', keyArgs] as const
}

export function useGetActionModifyClusterIamRoles<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyClusterIamRoles']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ModifyClusterIamRoles']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=ModifyClusterIamRoles']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionModifyClusterIamRolesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=ModifyClusterIamRoles']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=ModifyClusterIamRoles'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionModifyClusterIamRoles<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyClusterIamRoles']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ModifyClusterIamRoles']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=ModifyClusterIamRoles']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionModifyClusterIamRolesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=ModifyClusterIamRoles']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=ModifyClusterIamRoles'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionModifyClusterIamRolesKey() {
  return ['#Action=ModifyClusterIamRoles', '/#Action=ModifyClusterIamRoles', 'POST'] as const
}

export function usePostActionModifyClusterIamRoles<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyClusterIamRoles']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ModifyClusterIamRoles']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=ModifyClusterIamRoles']['post']>[0]
      options: Parameters<(typeof client)['#Action=ModifyClusterIamRoles']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionModifyClusterIamRolesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=ModifyClusterIamRoles']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=ModifyClusterIamRoles']['post']>[0]
        options: Parameters<(typeof client)['#Action=ModifyClusterIamRoles']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=ModifyClusterIamRoles']['post']>[0]
            options: Parameters<(typeof client)['#Action=ModifyClusterIamRoles']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=ModifyClusterIamRoles'].post(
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

export function getGetActionModifyClusterMaintenanceKey(
  options: Parameters<(typeof client)['#Action=ModifyClusterMaintenance']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ModifyClusterMaintenance', '/#Action=ModifyClusterMaintenance', keyArgs] as const
}

export function useGetActionModifyClusterMaintenance<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyClusterMaintenance']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ModifyClusterMaintenance']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=ModifyClusterMaintenance']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionModifyClusterMaintenanceKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=ModifyClusterMaintenance']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=ModifyClusterMaintenance'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionModifyClusterMaintenance<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyClusterMaintenance']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ModifyClusterMaintenance']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=ModifyClusterMaintenance']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionModifyClusterMaintenanceKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=ModifyClusterMaintenance']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=ModifyClusterMaintenance'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionModifyClusterMaintenanceKey() {
  return ['#Action=ModifyClusterMaintenance', '/#Action=ModifyClusterMaintenance', 'POST'] as const
}

export function usePostActionModifyClusterMaintenance<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyClusterMaintenance']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ModifyClusterMaintenance']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=ModifyClusterMaintenance']['post']>[0]
      options: Parameters<(typeof client)['#Action=ModifyClusterMaintenance']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionModifyClusterMaintenanceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=ModifyClusterMaintenance']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=ModifyClusterMaintenance']['post']>[0]
        options: Parameters<(typeof client)['#Action=ModifyClusterMaintenance']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=ModifyClusterMaintenance']['post']>[0]
            options: Parameters<(typeof client)['#Action=ModifyClusterMaintenance']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=ModifyClusterMaintenance'].post(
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

export function getGetActionModifyClusterParameterGroupKey(
  options: Parameters<(typeof client)['#Action=ModifyClusterParameterGroup']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=ModifyClusterParameterGroup',
    '/#Action=ModifyClusterParameterGroup',
    keyArgs,
  ] as const
}

export function useGetActionModifyClusterParameterGroup<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyClusterParameterGroup']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ModifyClusterParameterGroup']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=ModifyClusterParameterGroup']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionModifyClusterParameterGroupKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=ModifyClusterParameterGroup']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=ModifyClusterParameterGroup'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionModifyClusterParameterGroup<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyClusterParameterGroup']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ModifyClusterParameterGroup']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=ModifyClusterParameterGroup']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionModifyClusterParameterGroupKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=ModifyClusterParameterGroup']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=ModifyClusterParameterGroup'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionModifyClusterParameterGroupKey() {
  return [
    '#Action=ModifyClusterParameterGroup',
    '/#Action=ModifyClusterParameterGroup',
    'POST',
  ] as const
}

export function usePostActionModifyClusterParameterGroup<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyClusterParameterGroup']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ModifyClusterParameterGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=ModifyClusterParameterGroup']['post']>[0]
      options: Parameters<(typeof client)['#Action=ModifyClusterParameterGroup']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionModifyClusterParameterGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=ModifyClusterParameterGroup']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=ModifyClusterParameterGroup']['post']>[0]
        options: Parameters<(typeof client)['#Action=ModifyClusterParameterGroup']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=ModifyClusterParameterGroup']['post']>[0]
            options: Parameters<(typeof client)['#Action=ModifyClusterParameterGroup']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=ModifyClusterParameterGroup'].post(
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

export function getGetActionModifyClusterSnapshotKey(
  options: Parameters<(typeof client)['#Action=ModifyClusterSnapshot']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ModifyClusterSnapshot', '/#Action=ModifyClusterSnapshot', keyArgs] as const
}

export function useGetActionModifyClusterSnapshot<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyClusterSnapshot']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ModifyClusterSnapshot']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=ModifyClusterSnapshot']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionModifyClusterSnapshotKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=ModifyClusterSnapshot']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=ModifyClusterSnapshot'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionModifyClusterSnapshot<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyClusterSnapshot']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ModifyClusterSnapshot']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=ModifyClusterSnapshot']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionModifyClusterSnapshotKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=ModifyClusterSnapshot']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=ModifyClusterSnapshot'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionModifyClusterSnapshotKey() {
  return ['#Action=ModifyClusterSnapshot', '/#Action=ModifyClusterSnapshot', 'POST'] as const
}

export function usePostActionModifyClusterSnapshot<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyClusterSnapshot']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ModifyClusterSnapshot']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=ModifyClusterSnapshot']['post']>[0]
      options: Parameters<(typeof client)['#Action=ModifyClusterSnapshot']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionModifyClusterSnapshotKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=ModifyClusterSnapshot']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=ModifyClusterSnapshot']['post']>[0]
        options: Parameters<(typeof client)['#Action=ModifyClusterSnapshot']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=ModifyClusterSnapshot']['post']>[0]
            options: Parameters<(typeof client)['#Action=ModifyClusterSnapshot']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=ModifyClusterSnapshot'].post(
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

export function getGetActionModifyClusterSnapshotScheduleKey(
  options: Parameters<(typeof client)['#Action=ModifyClusterSnapshotSchedule']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=ModifyClusterSnapshotSchedule',
    '/#Action=ModifyClusterSnapshotSchedule',
    keyArgs,
  ] as const
}

export function useGetActionModifyClusterSnapshotSchedule<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyClusterSnapshotSchedule']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ModifyClusterSnapshotSchedule']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=ModifyClusterSnapshotSchedule']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionModifyClusterSnapshotScheduleKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=ModifyClusterSnapshotSchedule']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=ModifyClusterSnapshotSchedule'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionModifyClusterSnapshotSchedule<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyClusterSnapshotSchedule']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ModifyClusterSnapshotSchedule']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=ModifyClusterSnapshotSchedule']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionModifyClusterSnapshotScheduleKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=ModifyClusterSnapshotSchedule']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=ModifyClusterSnapshotSchedule'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionModifyClusterSnapshotScheduleKey() {
  return [
    '#Action=ModifyClusterSnapshotSchedule',
    '/#Action=ModifyClusterSnapshotSchedule',
    'POST',
  ] as const
}

export function usePostActionModifyClusterSnapshotSchedule<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyClusterSnapshotSchedule']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ModifyClusterSnapshotSchedule']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=ModifyClusterSnapshotSchedule']['post']>[0]
      options: Parameters<(typeof client)['#Action=ModifyClusterSnapshotSchedule']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionModifyClusterSnapshotScheduleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=ModifyClusterSnapshotSchedule']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=ModifyClusterSnapshotSchedule']['post']>[0]
        options: Parameters<(typeof client)['#Action=ModifyClusterSnapshotSchedule']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=ModifyClusterSnapshotSchedule']['post']>[0]
            options: Parameters<(typeof client)['#Action=ModifyClusterSnapshotSchedule']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=ModifyClusterSnapshotSchedule'].post(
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

export function getGetActionModifyClusterSubnetGroupKey(
  options: Parameters<(typeof client)['#Action=ModifyClusterSubnetGroup']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ModifyClusterSubnetGroup', '/#Action=ModifyClusterSubnetGroup', keyArgs] as const
}

export function useGetActionModifyClusterSubnetGroup<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyClusterSubnetGroup']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ModifyClusterSubnetGroup']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=ModifyClusterSubnetGroup']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionModifyClusterSubnetGroupKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=ModifyClusterSubnetGroup']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=ModifyClusterSubnetGroup'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionModifyClusterSubnetGroup<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyClusterSubnetGroup']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ModifyClusterSubnetGroup']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=ModifyClusterSubnetGroup']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionModifyClusterSubnetGroupKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=ModifyClusterSubnetGroup']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=ModifyClusterSubnetGroup'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionModifyClusterSubnetGroupKey() {
  return ['#Action=ModifyClusterSubnetGroup', '/#Action=ModifyClusterSubnetGroup', 'POST'] as const
}

export function usePostActionModifyClusterSubnetGroup<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyClusterSubnetGroup']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ModifyClusterSubnetGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=ModifyClusterSubnetGroup']['post']>[0]
      options: Parameters<(typeof client)['#Action=ModifyClusterSubnetGroup']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionModifyClusterSubnetGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=ModifyClusterSubnetGroup']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=ModifyClusterSubnetGroup']['post']>[0]
        options: Parameters<(typeof client)['#Action=ModifyClusterSubnetGroup']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=ModifyClusterSubnetGroup']['post']>[0]
            options: Parameters<(typeof client)['#Action=ModifyClusterSubnetGroup']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=ModifyClusterSubnetGroup'].post(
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

export function getGetActionModifyEndpointAccessKey(
  options: Parameters<(typeof client)['#Action=ModifyEndpointAccess']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ModifyEndpointAccess', '/#Action=ModifyEndpointAccess', keyArgs] as const
}

export function useGetActionModifyEndpointAccess<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyEndpointAccess']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ModifyEndpointAccess']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=ModifyEndpointAccess']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionModifyEndpointAccessKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=ModifyEndpointAccess']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=ModifyEndpointAccess'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionModifyEndpointAccess<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyEndpointAccess']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ModifyEndpointAccess']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=ModifyEndpointAccess']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionModifyEndpointAccessKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=ModifyEndpointAccess']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=ModifyEndpointAccess'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionModifyEndpointAccessKey() {
  return ['#Action=ModifyEndpointAccess', '/#Action=ModifyEndpointAccess', 'POST'] as const
}

export function usePostActionModifyEndpointAccess<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyEndpointAccess']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ModifyEndpointAccess']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=ModifyEndpointAccess']['post']>[0]
      options: Parameters<(typeof client)['#Action=ModifyEndpointAccess']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionModifyEndpointAccessKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=ModifyEndpointAccess']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=ModifyEndpointAccess']['post']>[0]
        options: Parameters<(typeof client)['#Action=ModifyEndpointAccess']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=ModifyEndpointAccess']['post']>[0]
            options: Parameters<(typeof client)['#Action=ModifyEndpointAccess']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=ModifyEndpointAccess'].post(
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

export function getGetActionModifyEventSubscriptionKey(
  options: Parameters<(typeof client)['#Action=ModifyEventSubscription']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ModifyEventSubscription', '/#Action=ModifyEventSubscription', keyArgs] as const
}

export function useGetActionModifyEventSubscription<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyEventSubscription']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ModifyEventSubscription']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=ModifyEventSubscription']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionModifyEventSubscriptionKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=ModifyEventSubscription']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=ModifyEventSubscription'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionModifyEventSubscription<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyEventSubscription']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ModifyEventSubscription']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=ModifyEventSubscription']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionModifyEventSubscriptionKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=ModifyEventSubscription']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=ModifyEventSubscription'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionModifyEventSubscriptionKey() {
  return ['#Action=ModifyEventSubscription', '/#Action=ModifyEventSubscription', 'POST'] as const
}

export function usePostActionModifyEventSubscription<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyEventSubscription']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ModifyEventSubscription']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=ModifyEventSubscription']['post']>[0]
      options: Parameters<(typeof client)['#Action=ModifyEventSubscription']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionModifyEventSubscriptionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=ModifyEventSubscription']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=ModifyEventSubscription']['post']>[0]
        options: Parameters<(typeof client)['#Action=ModifyEventSubscription']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=ModifyEventSubscription']['post']>[0]
            options: Parameters<(typeof client)['#Action=ModifyEventSubscription']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=ModifyEventSubscription'].post(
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

export function getGetActionModifyScheduledActionKey(
  options: Parameters<(typeof client)['#Action=ModifyScheduledAction']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ModifyScheduledAction', '/#Action=ModifyScheduledAction', keyArgs] as const
}

export function useGetActionModifyScheduledAction<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyScheduledAction']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ModifyScheduledAction']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=ModifyScheduledAction']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionModifyScheduledActionKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=ModifyScheduledAction']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=ModifyScheduledAction'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionModifyScheduledAction<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyScheduledAction']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ModifyScheduledAction']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=ModifyScheduledAction']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionModifyScheduledActionKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=ModifyScheduledAction']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=ModifyScheduledAction'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionModifyScheduledActionKey() {
  return ['#Action=ModifyScheduledAction', '/#Action=ModifyScheduledAction', 'POST'] as const
}

export function usePostActionModifyScheduledAction<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyScheduledAction']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ModifyScheduledAction']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=ModifyScheduledAction']['post']>[0]
      options: Parameters<(typeof client)['#Action=ModifyScheduledAction']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionModifyScheduledActionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=ModifyScheduledAction']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=ModifyScheduledAction']['post']>[0]
        options: Parameters<(typeof client)['#Action=ModifyScheduledAction']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=ModifyScheduledAction']['post']>[0]
            options: Parameters<(typeof client)['#Action=ModifyScheduledAction']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=ModifyScheduledAction'].post(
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

export function getGetActionModifySnapshotCopyRetentionPeriodKey(
  options: Parameters<(typeof client)['#Action=ModifySnapshotCopyRetentionPeriod']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=ModifySnapshotCopyRetentionPeriod',
    '/#Action=ModifySnapshotCopyRetentionPeriod',
    keyArgs,
  ] as const
}

export function useGetActionModifySnapshotCopyRetentionPeriod<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=ModifySnapshotCopyRetentionPeriod']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ModifySnapshotCopyRetentionPeriod']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=ModifySnapshotCopyRetentionPeriod']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionModifySnapshotCopyRetentionPeriodKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=ModifySnapshotCopyRetentionPeriod']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=ModifySnapshotCopyRetentionPeriod'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionModifySnapshotCopyRetentionPeriod<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=ModifySnapshotCopyRetentionPeriod']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ModifySnapshotCopyRetentionPeriod']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=ModifySnapshotCopyRetentionPeriod']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionModifySnapshotCopyRetentionPeriodKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=ModifySnapshotCopyRetentionPeriod']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=ModifySnapshotCopyRetentionPeriod'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionModifySnapshotCopyRetentionPeriodKey() {
  return [
    '#Action=ModifySnapshotCopyRetentionPeriod',
    '/#Action=ModifySnapshotCopyRetentionPeriod',
    'POST',
  ] as const
}

export function usePostActionModifySnapshotCopyRetentionPeriod<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=ModifySnapshotCopyRetentionPeriod']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ModifySnapshotCopyRetentionPeriod']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=ModifySnapshotCopyRetentionPeriod']['post']>[0]
      options: Parameters<(typeof client)['#Action=ModifySnapshotCopyRetentionPeriod']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionModifySnapshotCopyRetentionPeriodKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=ModifySnapshotCopyRetentionPeriod']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=ModifySnapshotCopyRetentionPeriod']['post']>[0]
        options: Parameters<(typeof client)['#Action=ModifySnapshotCopyRetentionPeriod']['post']>[1]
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
              (typeof client)['#Action=ModifySnapshotCopyRetentionPeriod']['post']
            >[0]
            options: Parameters<
              (typeof client)['#Action=ModifySnapshotCopyRetentionPeriod']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=ModifySnapshotCopyRetentionPeriod'].post(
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

export function getGetActionModifySnapshotScheduleKey(
  options: Parameters<(typeof client)['#Action=ModifySnapshotSchedule']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ModifySnapshotSchedule', '/#Action=ModifySnapshotSchedule', keyArgs] as const
}

export function useGetActionModifySnapshotSchedule<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifySnapshotSchedule']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ModifySnapshotSchedule']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=ModifySnapshotSchedule']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionModifySnapshotScheduleKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=ModifySnapshotSchedule']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=ModifySnapshotSchedule'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionModifySnapshotSchedule<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifySnapshotSchedule']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ModifySnapshotSchedule']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=ModifySnapshotSchedule']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionModifySnapshotScheduleKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=ModifySnapshotSchedule']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=ModifySnapshotSchedule'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionModifySnapshotScheduleKey() {
  return ['#Action=ModifySnapshotSchedule', '/#Action=ModifySnapshotSchedule', 'POST'] as const
}

export function usePostActionModifySnapshotSchedule<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifySnapshotSchedule']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ModifySnapshotSchedule']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=ModifySnapshotSchedule']['post']>[0]
      options: Parameters<(typeof client)['#Action=ModifySnapshotSchedule']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionModifySnapshotScheduleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=ModifySnapshotSchedule']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=ModifySnapshotSchedule']['post']>[0]
        options: Parameters<(typeof client)['#Action=ModifySnapshotSchedule']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=ModifySnapshotSchedule']['post']>[0]
            options: Parameters<(typeof client)['#Action=ModifySnapshotSchedule']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=ModifySnapshotSchedule'].post(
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

export function getGetActionModifyUsageLimitKey(
  options: Parameters<(typeof client)['#Action=ModifyUsageLimit']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ModifyUsageLimit', '/#Action=ModifyUsageLimit', keyArgs] as const
}

export function useGetActionModifyUsageLimit<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyUsageLimit']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ModifyUsageLimit']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=ModifyUsageLimit']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionModifyUsageLimitKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=ModifyUsageLimit']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=ModifyUsageLimit'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionModifyUsageLimit<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyUsageLimit']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ModifyUsageLimit']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=ModifyUsageLimit']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionModifyUsageLimitKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=ModifyUsageLimit']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=ModifyUsageLimit'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionModifyUsageLimitKey() {
  return ['#Action=ModifyUsageLimit', '/#Action=ModifyUsageLimit', 'POST'] as const
}

export function usePostActionModifyUsageLimit<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyUsageLimit']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ModifyUsageLimit']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=ModifyUsageLimit']['post']>[0]
      options: Parameters<(typeof client)['#Action=ModifyUsageLimit']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionModifyUsageLimitKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=ModifyUsageLimit']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=ModifyUsageLimit']['post']>[0]
        options: Parameters<(typeof client)['#Action=ModifyUsageLimit']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=ModifyUsageLimit']['post']>[0]
            options: Parameters<(typeof client)['#Action=ModifyUsageLimit']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=ModifyUsageLimit'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetActionPauseClusterKey(
  options: Parameters<(typeof client)['#Action=PauseCluster']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=PauseCluster', '/#Action=PauseCluster', keyArgs] as const
}

export function useGetActionPauseCluster<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PauseCluster']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=PauseCluster']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=PauseCluster']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionPauseClusterKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=PauseCluster']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=PauseCluster'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionPauseCluster<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PauseCluster']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=PauseCluster']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=PauseCluster']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionPauseClusterKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=PauseCluster']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=PauseCluster'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionPauseClusterKey() {
  return ['#Action=PauseCluster', '/#Action=PauseCluster', 'POST'] as const
}

export function usePostActionPauseCluster<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PauseCluster']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=PauseCluster']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=PauseCluster']['post']>[0]
      options: Parameters<(typeof client)['#Action=PauseCluster']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionPauseClusterKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=PauseCluster']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=PauseCluster']['post']>[0]
        options: Parameters<(typeof client)['#Action=PauseCluster']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=PauseCluster']['post']>[0]
            options: Parameters<(typeof client)['#Action=PauseCluster']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=PauseCluster'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetActionPurchaseReservedNodeOfferingKey(
  options: Parameters<(typeof client)['#Action=PurchaseReservedNodeOffering']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=PurchaseReservedNodeOffering',
    '/#Action=PurchaseReservedNodeOffering',
    keyArgs,
  ] as const
}

export function useGetActionPurchaseReservedNodeOffering<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PurchaseReservedNodeOffering']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=PurchaseReservedNodeOffering']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=PurchaseReservedNodeOffering']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionPurchaseReservedNodeOfferingKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=PurchaseReservedNodeOffering']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=PurchaseReservedNodeOffering'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionPurchaseReservedNodeOffering<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PurchaseReservedNodeOffering']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=PurchaseReservedNodeOffering']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=PurchaseReservedNodeOffering']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionPurchaseReservedNodeOfferingKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=PurchaseReservedNodeOffering']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=PurchaseReservedNodeOffering'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionPurchaseReservedNodeOfferingKey() {
  return [
    '#Action=PurchaseReservedNodeOffering',
    '/#Action=PurchaseReservedNodeOffering',
    'POST',
  ] as const
}

export function usePostActionPurchaseReservedNodeOffering<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PurchaseReservedNodeOffering']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=PurchaseReservedNodeOffering']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=PurchaseReservedNodeOffering']['post']>[0]
      options: Parameters<(typeof client)['#Action=PurchaseReservedNodeOffering']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionPurchaseReservedNodeOfferingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=PurchaseReservedNodeOffering']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=PurchaseReservedNodeOffering']['post']>[0]
        options: Parameters<(typeof client)['#Action=PurchaseReservedNodeOffering']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=PurchaseReservedNodeOffering']['post']>[0]
            options: Parameters<(typeof client)['#Action=PurchaseReservedNodeOffering']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=PurchaseReservedNodeOffering'].post(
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

export function getGetActionRebootClusterKey(
  options: Parameters<(typeof client)['#Action=RebootCluster']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=RebootCluster', '/#Action=RebootCluster', keyArgs] as const
}

export function useGetActionRebootCluster<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RebootCluster']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=RebootCluster']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=RebootCluster']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionRebootClusterKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=RebootCluster']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=RebootCluster'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionRebootCluster<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RebootCluster']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=RebootCluster']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=RebootCluster']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionRebootClusterKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=RebootCluster']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=RebootCluster'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionRebootClusterKey() {
  return ['#Action=RebootCluster', '/#Action=RebootCluster', 'POST'] as const
}

export function usePostActionRebootCluster<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RebootCluster']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=RebootCluster']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=RebootCluster']['post']>[0]
      options: Parameters<(typeof client)['#Action=RebootCluster']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionRebootClusterKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=RebootCluster']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=RebootCluster']['post']>[0]
        options: Parameters<(typeof client)['#Action=RebootCluster']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=RebootCluster']['post']>[0]
            options: Parameters<(typeof client)['#Action=RebootCluster']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=RebootCluster'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetActionRejectDataShareKey(
  options: Parameters<(typeof client)['#Action=RejectDataShare']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=RejectDataShare', '/#Action=RejectDataShare', keyArgs] as const
}

export function useGetActionRejectDataShare<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RejectDataShare']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=RejectDataShare']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=RejectDataShare']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionRejectDataShareKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=RejectDataShare']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=RejectDataShare'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionRejectDataShare<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RejectDataShare']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=RejectDataShare']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=RejectDataShare']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionRejectDataShareKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=RejectDataShare']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=RejectDataShare'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionRejectDataShareKey() {
  return ['#Action=RejectDataShare', '/#Action=RejectDataShare', 'POST'] as const
}

export function usePostActionRejectDataShare<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RejectDataShare']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=RejectDataShare']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=RejectDataShare']['post']>[0]
      options: Parameters<(typeof client)['#Action=RejectDataShare']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionRejectDataShareKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=RejectDataShare']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=RejectDataShare']['post']>[0]
        options: Parameters<(typeof client)['#Action=RejectDataShare']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=RejectDataShare']['post']>[0]
            options: Parameters<(typeof client)['#Action=RejectDataShare']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=RejectDataShare'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetActionResetClusterParameterGroupKey(
  options: Parameters<(typeof client)['#Action=ResetClusterParameterGroup']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=ResetClusterParameterGroup',
    '/#Action=ResetClusterParameterGroup',
    keyArgs,
  ] as const
}

export function useGetActionResetClusterParameterGroup<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ResetClusterParameterGroup']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ResetClusterParameterGroup']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=ResetClusterParameterGroup']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionResetClusterParameterGroupKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=ResetClusterParameterGroup']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=ResetClusterParameterGroup'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionResetClusterParameterGroup<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ResetClusterParameterGroup']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ResetClusterParameterGroup']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=ResetClusterParameterGroup']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionResetClusterParameterGroupKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=ResetClusterParameterGroup']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=ResetClusterParameterGroup'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionResetClusterParameterGroupKey() {
  return [
    '#Action=ResetClusterParameterGroup',
    '/#Action=ResetClusterParameterGroup',
    'POST',
  ] as const
}

export function usePostActionResetClusterParameterGroup<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ResetClusterParameterGroup']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ResetClusterParameterGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=ResetClusterParameterGroup']['post']>[0]
      options: Parameters<(typeof client)['#Action=ResetClusterParameterGroup']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionResetClusterParameterGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=ResetClusterParameterGroup']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=ResetClusterParameterGroup']['post']>[0]
        options: Parameters<(typeof client)['#Action=ResetClusterParameterGroup']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=ResetClusterParameterGroup']['post']>[0]
            options: Parameters<(typeof client)['#Action=ResetClusterParameterGroup']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=ResetClusterParameterGroup'].post(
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

export function getGetActionResizeClusterKey(
  options: Parameters<(typeof client)['#Action=ResizeCluster']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ResizeCluster', '/#Action=ResizeCluster', keyArgs] as const
}

export function useGetActionResizeCluster<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ResizeCluster']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ResizeCluster']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=ResizeCluster']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionResizeClusterKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=ResizeCluster']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=ResizeCluster'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionResizeCluster<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ResizeCluster']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ResizeCluster']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=ResizeCluster']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionResizeClusterKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=ResizeCluster']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=ResizeCluster'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionResizeClusterKey() {
  return ['#Action=ResizeCluster', '/#Action=ResizeCluster', 'POST'] as const
}

export function usePostActionResizeCluster<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ResizeCluster']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ResizeCluster']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=ResizeCluster']['post']>[0]
      options: Parameters<(typeof client)['#Action=ResizeCluster']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionResizeClusterKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=ResizeCluster']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=ResizeCluster']['post']>[0]
        options: Parameters<(typeof client)['#Action=ResizeCluster']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=ResizeCluster']['post']>[0]
            options: Parameters<(typeof client)['#Action=ResizeCluster']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=ResizeCluster'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetActionRestoreFromClusterSnapshotKey(
  options: Parameters<(typeof client)['#Action=RestoreFromClusterSnapshot']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=RestoreFromClusterSnapshot',
    '/#Action=RestoreFromClusterSnapshot',
    keyArgs,
  ] as const
}

export function useGetActionRestoreFromClusterSnapshot<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RestoreFromClusterSnapshot']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=RestoreFromClusterSnapshot']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=RestoreFromClusterSnapshot']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionRestoreFromClusterSnapshotKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=RestoreFromClusterSnapshot']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=RestoreFromClusterSnapshot'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionRestoreFromClusterSnapshot<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RestoreFromClusterSnapshot']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=RestoreFromClusterSnapshot']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=RestoreFromClusterSnapshot']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionRestoreFromClusterSnapshotKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=RestoreFromClusterSnapshot']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=RestoreFromClusterSnapshot'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionRestoreFromClusterSnapshotKey() {
  return [
    '#Action=RestoreFromClusterSnapshot',
    '/#Action=RestoreFromClusterSnapshot',
    'POST',
  ] as const
}

export function usePostActionRestoreFromClusterSnapshot<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RestoreFromClusterSnapshot']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=RestoreFromClusterSnapshot']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=RestoreFromClusterSnapshot']['post']>[0]
      options: Parameters<(typeof client)['#Action=RestoreFromClusterSnapshot']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionRestoreFromClusterSnapshotKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=RestoreFromClusterSnapshot']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=RestoreFromClusterSnapshot']['post']>[0]
        options: Parameters<(typeof client)['#Action=RestoreFromClusterSnapshot']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=RestoreFromClusterSnapshot']['post']>[0]
            options: Parameters<(typeof client)['#Action=RestoreFromClusterSnapshot']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=RestoreFromClusterSnapshot'].post(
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

export function getGetActionRestoreTableFromClusterSnapshotKey(
  options: Parameters<(typeof client)['#Action=RestoreTableFromClusterSnapshot']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=RestoreTableFromClusterSnapshot',
    '/#Action=RestoreTableFromClusterSnapshot',
    keyArgs,
  ] as const
}

export function useGetActionRestoreTableFromClusterSnapshot<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RestoreTableFromClusterSnapshot']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=RestoreTableFromClusterSnapshot']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=RestoreTableFromClusterSnapshot']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionRestoreTableFromClusterSnapshotKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=RestoreTableFromClusterSnapshot']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=RestoreTableFromClusterSnapshot'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionRestoreTableFromClusterSnapshot<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RestoreTableFromClusterSnapshot']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=RestoreTableFromClusterSnapshot']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=RestoreTableFromClusterSnapshot']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionRestoreTableFromClusterSnapshotKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=RestoreTableFromClusterSnapshot']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=RestoreTableFromClusterSnapshot'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionRestoreTableFromClusterSnapshotKey() {
  return [
    '#Action=RestoreTableFromClusterSnapshot',
    '/#Action=RestoreTableFromClusterSnapshot',
    'POST',
  ] as const
}

export function usePostActionRestoreTableFromClusterSnapshot<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=RestoreTableFromClusterSnapshot']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=RestoreTableFromClusterSnapshot']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=RestoreTableFromClusterSnapshot']['post']>[0]
      options: Parameters<(typeof client)['#Action=RestoreTableFromClusterSnapshot']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionRestoreTableFromClusterSnapshotKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=RestoreTableFromClusterSnapshot']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=RestoreTableFromClusterSnapshot']['post']>[0]
        options: Parameters<(typeof client)['#Action=RestoreTableFromClusterSnapshot']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=RestoreTableFromClusterSnapshot']['post']>[0]
            options: Parameters<
              (typeof client)['#Action=RestoreTableFromClusterSnapshot']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=RestoreTableFromClusterSnapshot'].post(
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

export function getGetActionResumeClusterKey(
  options: Parameters<(typeof client)['#Action=ResumeCluster']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ResumeCluster', '/#Action=ResumeCluster', keyArgs] as const
}

export function useGetActionResumeCluster<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ResumeCluster']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ResumeCluster']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=ResumeCluster']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionResumeClusterKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=ResumeCluster']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=ResumeCluster'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionResumeCluster<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ResumeCluster']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ResumeCluster']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=ResumeCluster']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionResumeClusterKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=ResumeCluster']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=ResumeCluster'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionResumeClusterKey() {
  return ['#Action=ResumeCluster', '/#Action=ResumeCluster', 'POST'] as const
}

export function usePostActionResumeCluster<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ResumeCluster']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ResumeCluster']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=ResumeCluster']['post']>[0]
      options: Parameters<(typeof client)['#Action=ResumeCluster']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionResumeClusterKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=ResumeCluster']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=ResumeCluster']['post']>[0]
        options: Parameters<(typeof client)['#Action=ResumeCluster']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=ResumeCluster']['post']>[0]
            options: Parameters<(typeof client)['#Action=ResumeCluster']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=ResumeCluster'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetActionRevokeClusterSecurityGroupIngressKey(
  options: Parameters<(typeof client)['#Action=RevokeClusterSecurityGroupIngress']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=RevokeClusterSecurityGroupIngress',
    '/#Action=RevokeClusterSecurityGroupIngress',
    keyArgs,
  ] as const
}

export function useGetActionRevokeClusterSecurityGroupIngress<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=RevokeClusterSecurityGroupIngress']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=RevokeClusterSecurityGroupIngress']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=RevokeClusterSecurityGroupIngress']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionRevokeClusterSecurityGroupIngressKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=RevokeClusterSecurityGroupIngress']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=RevokeClusterSecurityGroupIngress'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionRevokeClusterSecurityGroupIngress<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=RevokeClusterSecurityGroupIngress']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=RevokeClusterSecurityGroupIngress']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=RevokeClusterSecurityGroupIngress']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionRevokeClusterSecurityGroupIngressKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=RevokeClusterSecurityGroupIngress']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['#Action=RevokeClusterSecurityGroupIngress'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionRevokeClusterSecurityGroupIngressKey() {
  return [
    '#Action=RevokeClusterSecurityGroupIngress',
    '/#Action=RevokeClusterSecurityGroupIngress',
    'POST',
  ] as const
}

export function usePostActionRevokeClusterSecurityGroupIngress<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=RevokeClusterSecurityGroupIngress']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=RevokeClusterSecurityGroupIngress']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=RevokeClusterSecurityGroupIngress']['post']>[0]
      options: Parameters<(typeof client)['#Action=RevokeClusterSecurityGroupIngress']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionRevokeClusterSecurityGroupIngressKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=RevokeClusterSecurityGroupIngress']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=RevokeClusterSecurityGroupIngress']['post']>[0]
        options: Parameters<(typeof client)['#Action=RevokeClusterSecurityGroupIngress']['post']>[1]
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
              (typeof client)['#Action=RevokeClusterSecurityGroupIngress']['post']
            >[0]
            options: Parameters<
              (typeof client)['#Action=RevokeClusterSecurityGroupIngress']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=RevokeClusterSecurityGroupIngress'].post(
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

export function getGetActionRevokeEndpointAccessKey(
  options: Parameters<(typeof client)['#Action=RevokeEndpointAccess']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=RevokeEndpointAccess', '/#Action=RevokeEndpointAccess', keyArgs] as const
}

export function useGetActionRevokeEndpointAccess<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RevokeEndpointAccess']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=RevokeEndpointAccess']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=RevokeEndpointAccess']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionRevokeEndpointAccessKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=RevokeEndpointAccess']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=RevokeEndpointAccess'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionRevokeEndpointAccess<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RevokeEndpointAccess']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=RevokeEndpointAccess']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=RevokeEndpointAccess']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionRevokeEndpointAccessKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=RevokeEndpointAccess']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=RevokeEndpointAccess'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionRevokeEndpointAccessKey() {
  return ['#Action=RevokeEndpointAccess', '/#Action=RevokeEndpointAccess', 'POST'] as const
}

export function usePostActionRevokeEndpointAccess<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RevokeEndpointAccess']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=RevokeEndpointAccess']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=RevokeEndpointAccess']['post']>[0]
      options: Parameters<(typeof client)['#Action=RevokeEndpointAccess']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionRevokeEndpointAccessKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=RevokeEndpointAccess']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=RevokeEndpointAccess']['post']>[0]
        options: Parameters<(typeof client)['#Action=RevokeEndpointAccess']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=RevokeEndpointAccess']['post']>[0]
            options: Parameters<(typeof client)['#Action=RevokeEndpointAccess']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=RevokeEndpointAccess'].post(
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

export function getGetActionRevokeSnapshotAccessKey(
  options: Parameters<(typeof client)['#Action=RevokeSnapshotAccess']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=RevokeSnapshotAccess', '/#Action=RevokeSnapshotAccess', keyArgs] as const
}

export function useGetActionRevokeSnapshotAccess<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RevokeSnapshotAccess']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=RevokeSnapshotAccess']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=RevokeSnapshotAccess']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionRevokeSnapshotAccessKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=RevokeSnapshotAccess']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=RevokeSnapshotAccess'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionRevokeSnapshotAccess<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RevokeSnapshotAccess']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=RevokeSnapshotAccess']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=RevokeSnapshotAccess']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionRevokeSnapshotAccessKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=RevokeSnapshotAccess']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=RevokeSnapshotAccess'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionRevokeSnapshotAccessKey() {
  return ['#Action=RevokeSnapshotAccess', '/#Action=RevokeSnapshotAccess', 'POST'] as const
}

export function usePostActionRevokeSnapshotAccess<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RevokeSnapshotAccess']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=RevokeSnapshotAccess']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=RevokeSnapshotAccess']['post']>[0]
      options: Parameters<(typeof client)['#Action=RevokeSnapshotAccess']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionRevokeSnapshotAccessKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=RevokeSnapshotAccess']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=RevokeSnapshotAccess']['post']>[0]
        options: Parameters<(typeof client)['#Action=RevokeSnapshotAccess']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=RevokeSnapshotAccess']['post']>[0]
            options: Parameters<(typeof client)['#Action=RevokeSnapshotAccess']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=RevokeSnapshotAccess'].post(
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

export function getGetActionRotateEncryptionKeyKey(
  options: Parameters<(typeof client)['#Action=RotateEncryptionKey']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=RotateEncryptionKey', '/#Action=RotateEncryptionKey', keyArgs] as const
}

export function useGetActionRotateEncryptionKey<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RotateEncryptionKey']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=RotateEncryptionKey']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=RotateEncryptionKey']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionRotateEncryptionKeyKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=RotateEncryptionKey']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=RotateEncryptionKey'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionRotateEncryptionKey<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RotateEncryptionKey']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=RotateEncryptionKey']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=RotateEncryptionKey']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionRotateEncryptionKeyKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=RotateEncryptionKey']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=RotateEncryptionKey'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionRotateEncryptionKeyKey() {
  return ['#Action=RotateEncryptionKey', '/#Action=RotateEncryptionKey', 'POST'] as const
}

export function usePostActionRotateEncryptionKey<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RotateEncryptionKey']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=RotateEncryptionKey']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=RotateEncryptionKey']['post']>[0]
      options: Parameters<(typeof client)['#Action=RotateEncryptionKey']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionRotateEncryptionKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=RotateEncryptionKey']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=RotateEncryptionKey']['post']>[0]
        options: Parameters<(typeof client)['#Action=RotateEncryptionKey']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=RotateEncryptionKey']['post']>[0]
            options: Parameters<(typeof client)['#Action=RotateEncryptionKey']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=RotateEncryptionKey'].post(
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

export function getGetActionUpdatePartnerStatusKey(
  options: Parameters<(typeof client)['#Action=UpdatePartnerStatus']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=UpdatePartnerStatus', '/#Action=UpdatePartnerStatus', keyArgs] as const
}

export function useGetActionUpdatePartnerStatus<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdatePartnerStatus']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=UpdatePartnerStatus']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=UpdatePartnerStatus']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionUpdatePartnerStatusKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=UpdatePartnerStatus']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=UpdatePartnerStatus'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionUpdatePartnerStatus<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdatePartnerStatus']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=UpdatePartnerStatus']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['#Action=UpdatePartnerStatus']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionUpdatePartnerStatusKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=UpdatePartnerStatus']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['#Action=UpdatePartnerStatus'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostActionUpdatePartnerStatusKey() {
  return ['#Action=UpdatePartnerStatus', '/#Action=UpdatePartnerStatus', 'POST'] as const
}

export function usePostActionUpdatePartnerStatus<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdatePartnerStatus']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=UpdatePartnerStatus']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#Action=UpdatePartnerStatus']['post']>[0]
      options: Parameters<(typeof client)['#Action=UpdatePartnerStatus']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionUpdatePartnerStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#Action=UpdatePartnerStatus']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#Action=UpdatePartnerStatus']['post']>[0]
        options: Parameters<(typeof client)['#Action=UpdatePartnerStatus']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#Action=UpdatePartnerStatus']['post']>[0]
            options: Parameters<(typeof client)['#Action=UpdatePartnerStatus']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#Action=UpdatePartnerStatus'].post(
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
