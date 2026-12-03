import {
  useQuery,
  useSuspenseQuery,
  useMutation,
  queryOptions,
  mutationOptions,
} from '@tanstack/preact-query'
import type {
  UseQueryOptions,
  UseSuspenseQueryOptions,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/preact-query'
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

export function getActionAcceptReservedNodeExchangeQueryKey(
  options: Parameters<(typeof client)['#Action=AcceptReservedNodeExchange']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=AcceptReservedNodeExchange',
    '/#Action=AcceptReservedNodeExchange',
    keyArgs,
  ] as const
}

export function getActionAcceptReservedNodeExchangeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=AcceptReservedNodeExchange']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AcceptReservedNodeExchange']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=AcceptReservedNodeExchange']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=AcceptReservedNodeExchange']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionAcceptReservedNodeExchangeQueryKey>
  >({
    queryKey: getActionAcceptReservedNodeExchangeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=AcceptReservedNodeExchange'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionAcceptReservedNodeExchange<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=AcceptReservedNodeExchange']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AcceptReservedNodeExchange']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=AcceptReservedNodeExchange']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionAcceptReservedNodeExchangeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=AcceptReservedNodeExchange']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionAcceptReservedNodeExchangeQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionAcceptReservedNodeExchange<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=AcceptReservedNodeExchange']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AcceptReservedNodeExchange']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=AcceptReservedNodeExchange']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionAcceptReservedNodeExchangeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=AcceptReservedNodeExchange']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionAcceptReservedNodeExchangeQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionAcceptReservedNodeExchangeMutationKey() {
  return [
    '#Action=AcceptReservedNodeExchange',
    '/#Action=AcceptReservedNodeExchange',
    'POST',
  ] as const
}

export function getPostActionAcceptReservedNodeExchangeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AcceptReservedNodeExchange']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=AcceptReservedNodeExchange']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=AcceptReservedNodeExchange']['post']>[0]
      options: Parameters<(typeof client)['#Action=AcceptReservedNodeExchange']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionAcceptReservedNodeExchangeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=AcceptReservedNodeExchange'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionAcceptReservedNodeExchange<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AcceptReservedNodeExchange']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=AcceptReservedNodeExchange']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=AcceptReservedNodeExchange']['post']>[0]
          options: Parameters<(typeof client)['#Action=AcceptReservedNodeExchange']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionAcceptReservedNodeExchangeMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionAddPartnerQueryKey(
  options: Parameters<(typeof client)['#Action=AddPartner']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=AddPartner', '/#Action=AddPartner', keyArgs] as const
}

export function getActionAddPartnerQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=AddPartner']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AddPartner']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=AddPartner']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=AddPartner']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionAddPartnerQueryKey>
  >({
    queryKey: getActionAddPartnerQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=AddPartner'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionAddPartner<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=AddPartner']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AddPartner']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=AddPartner']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionAddPartnerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=AddPartner']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionAddPartnerQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionAddPartner<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=AddPartner']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AddPartner']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=AddPartner']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionAddPartnerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=AddPartner']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionAddPartnerQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionAddPartnerMutationKey() {
  return ['#Action=AddPartner', '/#Action=AddPartner', 'POST'] as const
}

export function getPostActionAddPartnerMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AddPartner']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=AddPartner']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=AddPartner']['post']>[0]
      options: Parameters<(typeof client)['#Action=AddPartner']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionAddPartnerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=AddPartner'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionAddPartner<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AddPartner']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=AddPartner']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=AddPartner']['post']>[0]
          options: Parameters<(typeof client)['#Action=AddPartner']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionAddPartnerMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionAssociateDataShareConsumerQueryKey(
  options: Parameters<(typeof client)['#Action=AssociateDataShareConsumer']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=AssociateDataShareConsumer',
    '/#Action=AssociateDataShareConsumer',
    keyArgs,
  ] as const
}

export function getActionAssociateDataShareConsumerQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=AssociateDataShareConsumer']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AssociateDataShareConsumer']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=AssociateDataShareConsumer']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=AssociateDataShareConsumer']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionAssociateDataShareConsumerQueryKey>
  >({
    queryKey: getActionAssociateDataShareConsumerQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=AssociateDataShareConsumer'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionAssociateDataShareConsumer<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=AssociateDataShareConsumer']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AssociateDataShareConsumer']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=AssociateDataShareConsumer']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionAssociateDataShareConsumerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=AssociateDataShareConsumer']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionAssociateDataShareConsumerQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionAssociateDataShareConsumer<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=AssociateDataShareConsumer']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AssociateDataShareConsumer']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=AssociateDataShareConsumer']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionAssociateDataShareConsumerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=AssociateDataShareConsumer']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionAssociateDataShareConsumerQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionAssociateDataShareConsumerMutationKey() {
  return [
    '#Action=AssociateDataShareConsumer',
    '/#Action=AssociateDataShareConsumer',
    'POST',
  ] as const
}

export function getPostActionAssociateDataShareConsumerMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AssociateDataShareConsumer']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=AssociateDataShareConsumer']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=AssociateDataShareConsumer']['post']>[0]
      options: Parameters<(typeof client)['#Action=AssociateDataShareConsumer']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionAssociateDataShareConsumerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=AssociateDataShareConsumer'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionAssociateDataShareConsumer<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AssociateDataShareConsumer']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=AssociateDataShareConsumer']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=AssociateDataShareConsumer']['post']>[0]
          options: Parameters<(typeof client)['#Action=AssociateDataShareConsumer']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionAssociateDataShareConsumerMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionAuthorizeClusterSecurityGroupIngressQueryKey(
  options: Parameters<(typeof client)['#Action=AuthorizeClusterSecurityGroupIngress']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=AuthorizeClusterSecurityGroupIngress',
    '/#Action=AuthorizeClusterSecurityGroupIngress',
    keyArgs,
  ] as const
}

export function getActionAuthorizeClusterSecurityGroupIngressQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=AuthorizeClusterSecurityGroupIngress']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=AuthorizeClusterSecurityGroupIngress']['get']>
    >['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=AuthorizeClusterSecurityGroupIngress']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=AuthorizeClusterSecurityGroupIngress']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionAuthorizeClusterSecurityGroupIngressQueryKey>
  >({
    queryKey: getActionAuthorizeClusterSecurityGroupIngressQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=AuthorizeClusterSecurityGroupIngress'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionAuthorizeClusterSecurityGroupIngress<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=AuthorizeClusterSecurityGroupIngress']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=AuthorizeClusterSecurityGroupIngress']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['#Action=AuthorizeClusterSecurityGroupIngress']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionAuthorizeClusterSecurityGroupIngressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=AuthorizeClusterSecurityGroupIngress']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionAuthorizeClusterSecurityGroupIngressQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionAuthorizeClusterSecurityGroupIngress<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=AuthorizeClusterSecurityGroupIngress']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=AuthorizeClusterSecurityGroupIngress']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['#Action=AuthorizeClusterSecurityGroupIngress']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionAuthorizeClusterSecurityGroupIngressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=AuthorizeClusterSecurityGroupIngress']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionAuthorizeClusterSecurityGroupIngressQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionAuthorizeClusterSecurityGroupIngressMutationKey() {
  return [
    '#Action=AuthorizeClusterSecurityGroupIngress',
    '/#Action=AuthorizeClusterSecurityGroupIngress',
    'POST',
  ] as const
}

export function getPostActionAuthorizeClusterSecurityGroupIngressMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=AuthorizeClusterSecurityGroupIngress']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=AuthorizeClusterSecurityGroupIngress']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=AuthorizeClusterSecurityGroupIngress']['post']>[0]
      options: Parameters<
        (typeof client)['#Action=AuthorizeClusterSecurityGroupIngress']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionAuthorizeClusterSecurityGroupIngressMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=AuthorizeClusterSecurityGroupIngress'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionAuthorizeClusterSecurityGroupIngress<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=AuthorizeClusterSecurityGroupIngress']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['#Action=AuthorizeClusterSecurityGroupIngress']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['#Action=AuthorizeClusterSecurityGroupIngress']['post']
          >[0]
          options: Parameters<
            (typeof client)['#Action=AuthorizeClusterSecurityGroupIngress']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionAuthorizeClusterSecurityGroupIngressMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionAuthorizeDataShareQueryKey(
  options: Parameters<(typeof client)['#Action=AuthorizeDataShare']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=AuthorizeDataShare', '/#Action=AuthorizeDataShare', keyArgs] as const
}

export function getActionAuthorizeDataShareQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=AuthorizeDataShare']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AuthorizeDataShare']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=AuthorizeDataShare']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=AuthorizeDataShare']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionAuthorizeDataShareQueryKey>
  >({
    queryKey: getActionAuthorizeDataShareQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=AuthorizeDataShare'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionAuthorizeDataShare<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=AuthorizeDataShare']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AuthorizeDataShare']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=AuthorizeDataShare']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionAuthorizeDataShareQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=AuthorizeDataShare']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionAuthorizeDataShareQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionAuthorizeDataShare<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=AuthorizeDataShare']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AuthorizeDataShare']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=AuthorizeDataShare']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionAuthorizeDataShareQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=AuthorizeDataShare']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionAuthorizeDataShareQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionAuthorizeDataShareMutationKey() {
  return ['#Action=AuthorizeDataShare', '/#Action=AuthorizeDataShare', 'POST'] as const
}

export function getPostActionAuthorizeDataShareMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AuthorizeDataShare']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=AuthorizeDataShare']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=AuthorizeDataShare']['post']>[0]
      options: Parameters<(typeof client)['#Action=AuthorizeDataShare']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionAuthorizeDataShareMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=AuthorizeDataShare'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionAuthorizeDataShare<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AuthorizeDataShare']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=AuthorizeDataShare']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=AuthorizeDataShare']['post']>[0]
          options: Parameters<(typeof client)['#Action=AuthorizeDataShare']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionAuthorizeDataShareMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionAuthorizeEndpointAccessQueryKey(
  options: Parameters<(typeof client)['#Action=AuthorizeEndpointAccess']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=AuthorizeEndpointAccess', '/#Action=AuthorizeEndpointAccess', keyArgs] as const
}

export function getActionAuthorizeEndpointAccessQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=AuthorizeEndpointAccess']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AuthorizeEndpointAccess']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=AuthorizeEndpointAccess']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=AuthorizeEndpointAccess']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionAuthorizeEndpointAccessQueryKey>
  >({
    queryKey: getActionAuthorizeEndpointAccessQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=AuthorizeEndpointAccess'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionAuthorizeEndpointAccess<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=AuthorizeEndpointAccess']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AuthorizeEndpointAccess']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=AuthorizeEndpointAccess']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionAuthorizeEndpointAccessQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=AuthorizeEndpointAccess']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionAuthorizeEndpointAccessQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionAuthorizeEndpointAccess<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=AuthorizeEndpointAccess']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AuthorizeEndpointAccess']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=AuthorizeEndpointAccess']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionAuthorizeEndpointAccessQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=AuthorizeEndpointAccess']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionAuthorizeEndpointAccessQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionAuthorizeEndpointAccessMutationKey() {
  return ['#Action=AuthorizeEndpointAccess', '/#Action=AuthorizeEndpointAccess', 'POST'] as const
}

export function getPostActionAuthorizeEndpointAccessMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AuthorizeEndpointAccess']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=AuthorizeEndpointAccess']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=AuthorizeEndpointAccess']['post']>[0]
      options: Parameters<(typeof client)['#Action=AuthorizeEndpointAccess']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionAuthorizeEndpointAccessMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=AuthorizeEndpointAccess'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionAuthorizeEndpointAccess<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AuthorizeEndpointAccess']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=AuthorizeEndpointAccess']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=AuthorizeEndpointAccess']['post']>[0]
          options: Parameters<(typeof client)['#Action=AuthorizeEndpointAccess']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionAuthorizeEndpointAccessMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionAuthorizeSnapshotAccessQueryKey(
  options: Parameters<(typeof client)['#Action=AuthorizeSnapshotAccess']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=AuthorizeSnapshotAccess', '/#Action=AuthorizeSnapshotAccess', keyArgs] as const
}

export function getActionAuthorizeSnapshotAccessQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=AuthorizeSnapshotAccess']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AuthorizeSnapshotAccess']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=AuthorizeSnapshotAccess']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=AuthorizeSnapshotAccess']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionAuthorizeSnapshotAccessQueryKey>
  >({
    queryKey: getActionAuthorizeSnapshotAccessQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=AuthorizeSnapshotAccess'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionAuthorizeSnapshotAccess<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=AuthorizeSnapshotAccess']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AuthorizeSnapshotAccess']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=AuthorizeSnapshotAccess']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionAuthorizeSnapshotAccessQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=AuthorizeSnapshotAccess']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionAuthorizeSnapshotAccessQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionAuthorizeSnapshotAccess<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=AuthorizeSnapshotAccess']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AuthorizeSnapshotAccess']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=AuthorizeSnapshotAccess']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionAuthorizeSnapshotAccessQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=AuthorizeSnapshotAccess']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionAuthorizeSnapshotAccessQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionAuthorizeSnapshotAccessMutationKey() {
  return ['#Action=AuthorizeSnapshotAccess', '/#Action=AuthorizeSnapshotAccess', 'POST'] as const
}

export function getPostActionAuthorizeSnapshotAccessMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AuthorizeSnapshotAccess']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=AuthorizeSnapshotAccess']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=AuthorizeSnapshotAccess']['post']>[0]
      options: Parameters<(typeof client)['#Action=AuthorizeSnapshotAccess']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionAuthorizeSnapshotAccessMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=AuthorizeSnapshotAccess'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionAuthorizeSnapshotAccess<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AuthorizeSnapshotAccess']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=AuthorizeSnapshotAccess']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=AuthorizeSnapshotAccess']['post']>[0]
          options: Parameters<(typeof client)['#Action=AuthorizeSnapshotAccess']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionAuthorizeSnapshotAccessMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionBatchDeleteClusterSnapshotsQueryKey(
  options: Parameters<(typeof client)['#Action=BatchDeleteClusterSnapshots']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=BatchDeleteClusterSnapshots',
    '/#Action=BatchDeleteClusterSnapshots',
    keyArgs,
  ] as const
}

export function getActionBatchDeleteClusterSnapshotsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=BatchDeleteClusterSnapshots']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=BatchDeleteClusterSnapshots']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=BatchDeleteClusterSnapshots']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=BatchDeleteClusterSnapshots']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionBatchDeleteClusterSnapshotsQueryKey>
  >({
    queryKey: getActionBatchDeleteClusterSnapshotsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=BatchDeleteClusterSnapshots'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionBatchDeleteClusterSnapshots<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=BatchDeleteClusterSnapshots']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=BatchDeleteClusterSnapshots']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=BatchDeleteClusterSnapshots']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionBatchDeleteClusterSnapshotsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=BatchDeleteClusterSnapshots']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionBatchDeleteClusterSnapshotsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionBatchDeleteClusterSnapshots<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=BatchDeleteClusterSnapshots']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=BatchDeleteClusterSnapshots']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=BatchDeleteClusterSnapshots']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionBatchDeleteClusterSnapshotsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=BatchDeleteClusterSnapshots']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionBatchDeleteClusterSnapshotsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionBatchDeleteClusterSnapshotsMutationKey() {
  return [
    '#Action=BatchDeleteClusterSnapshots',
    '/#Action=BatchDeleteClusterSnapshots',
    'POST',
  ] as const
}

export function getPostActionBatchDeleteClusterSnapshotsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=BatchDeleteClusterSnapshots']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=BatchDeleteClusterSnapshots']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=BatchDeleteClusterSnapshots']['post']>[0]
      options: Parameters<(typeof client)['#Action=BatchDeleteClusterSnapshots']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionBatchDeleteClusterSnapshotsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=BatchDeleteClusterSnapshots'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionBatchDeleteClusterSnapshots<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=BatchDeleteClusterSnapshots']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=BatchDeleteClusterSnapshots']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=BatchDeleteClusterSnapshots']['post']>[0]
          options: Parameters<(typeof client)['#Action=BatchDeleteClusterSnapshots']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionBatchDeleteClusterSnapshotsMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionBatchModifyClusterSnapshotsQueryKey(
  options: Parameters<(typeof client)['#Action=BatchModifyClusterSnapshots']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=BatchModifyClusterSnapshots',
    '/#Action=BatchModifyClusterSnapshots',
    keyArgs,
  ] as const
}

export function getActionBatchModifyClusterSnapshotsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=BatchModifyClusterSnapshots']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=BatchModifyClusterSnapshots']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=BatchModifyClusterSnapshots']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=BatchModifyClusterSnapshots']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionBatchModifyClusterSnapshotsQueryKey>
  >({
    queryKey: getActionBatchModifyClusterSnapshotsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=BatchModifyClusterSnapshots'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionBatchModifyClusterSnapshots<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=BatchModifyClusterSnapshots']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=BatchModifyClusterSnapshots']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=BatchModifyClusterSnapshots']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionBatchModifyClusterSnapshotsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=BatchModifyClusterSnapshots']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionBatchModifyClusterSnapshotsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionBatchModifyClusterSnapshots<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=BatchModifyClusterSnapshots']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=BatchModifyClusterSnapshots']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=BatchModifyClusterSnapshots']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionBatchModifyClusterSnapshotsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=BatchModifyClusterSnapshots']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionBatchModifyClusterSnapshotsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionBatchModifyClusterSnapshotsMutationKey() {
  return [
    '#Action=BatchModifyClusterSnapshots',
    '/#Action=BatchModifyClusterSnapshots',
    'POST',
  ] as const
}

export function getPostActionBatchModifyClusterSnapshotsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=BatchModifyClusterSnapshots']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=BatchModifyClusterSnapshots']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=BatchModifyClusterSnapshots']['post']>[0]
      options: Parameters<(typeof client)['#Action=BatchModifyClusterSnapshots']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionBatchModifyClusterSnapshotsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=BatchModifyClusterSnapshots'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionBatchModifyClusterSnapshots<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=BatchModifyClusterSnapshots']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=BatchModifyClusterSnapshots']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=BatchModifyClusterSnapshots']['post']>[0]
          options: Parameters<(typeof client)['#Action=BatchModifyClusterSnapshots']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionBatchModifyClusterSnapshotsMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionCancelResizeQueryKey(
  options: Parameters<(typeof client)['#Action=CancelResize']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=CancelResize', '/#Action=CancelResize', keyArgs] as const
}

export function getActionCancelResizeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CancelResize']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CancelResize']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=CancelResize']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CancelResize']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionCancelResizeQueryKey>
  >({
    queryKey: getActionCancelResizeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=CancelResize'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionCancelResize<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CancelResize']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CancelResize']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CancelResize']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionCancelResizeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CancelResize']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionCancelResizeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionCancelResize<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CancelResize']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CancelResize']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CancelResize']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionCancelResizeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CancelResize']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionCancelResizeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionCancelResizeMutationKey() {
  return ['#Action=CancelResize', '/#Action=CancelResize', 'POST'] as const
}

export function getPostActionCancelResizeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CancelResize']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CancelResize']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=CancelResize']['post']>[0]
      options: Parameters<(typeof client)['#Action=CancelResize']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionCancelResizeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=CancelResize'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionCancelResize<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CancelResize']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CancelResize']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=CancelResize']['post']>[0]
          options: Parameters<(typeof client)['#Action=CancelResize']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionCancelResizeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionCopyClusterSnapshotQueryKey(
  options: Parameters<(typeof client)['#Action=CopyClusterSnapshot']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=CopyClusterSnapshot', '/#Action=CopyClusterSnapshot', keyArgs] as const
}

export function getActionCopyClusterSnapshotQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CopyClusterSnapshot']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CopyClusterSnapshot']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=CopyClusterSnapshot']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CopyClusterSnapshot']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionCopyClusterSnapshotQueryKey>
  >({
    queryKey: getActionCopyClusterSnapshotQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=CopyClusterSnapshot'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionCopyClusterSnapshot<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CopyClusterSnapshot']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CopyClusterSnapshot']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CopyClusterSnapshot']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionCopyClusterSnapshotQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CopyClusterSnapshot']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionCopyClusterSnapshotQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionCopyClusterSnapshot<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CopyClusterSnapshot']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CopyClusterSnapshot']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CopyClusterSnapshot']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionCopyClusterSnapshotQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CopyClusterSnapshot']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionCopyClusterSnapshotQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionCopyClusterSnapshotMutationKey() {
  return ['#Action=CopyClusterSnapshot', '/#Action=CopyClusterSnapshot', 'POST'] as const
}

export function getPostActionCopyClusterSnapshotMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CopyClusterSnapshot']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CopyClusterSnapshot']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=CopyClusterSnapshot']['post']>[0]
      options: Parameters<(typeof client)['#Action=CopyClusterSnapshot']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionCopyClusterSnapshotMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=CopyClusterSnapshot'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionCopyClusterSnapshot<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CopyClusterSnapshot']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CopyClusterSnapshot']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=CopyClusterSnapshot']['post']>[0]
          options: Parameters<(typeof client)['#Action=CopyClusterSnapshot']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionCopyClusterSnapshotMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionCreateAuthenticationProfileQueryKey(
  options: Parameters<(typeof client)['#Action=CreateAuthenticationProfile']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=CreateAuthenticationProfile',
    '/#Action=CreateAuthenticationProfile',
    keyArgs,
  ] as const
}

export function getActionCreateAuthenticationProfileQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateAuthenticationProfile']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateAuthenticationProfile']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=CreateAuthenticationProfile']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateAuthenticationProfile']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionCreateAuthenticationProfileQueryKey>
  >({
    queryKey: getActionCreateAuthenticationProfileQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=CreateAuthenticationProfile'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionCreateAuthenticationProfile<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateAuthenticationProfile']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateAuthenticationProfile']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateAuthenticationProfile']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionCreateAuthenticationProfileQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateAuthenticationProfile']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionCreateAuthenticationProfileQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionCreateAuthenticationProfile<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateAuthenticationProfile']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateAuthenticationProfile']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateAuthenticationProfile']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionCreateAuthenticationProfileQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateAuthenticationProfile']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionCreateAuthenticationProfileQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionCreateAuthenticationProfileMutationKey() {
  return [
    '#Action=CreateAuthenticationProfile',
    '/#Action=CreateAuthenticationProfile',
    'POST',
  ] as const
}

export function getPostActionCreateAuthenticationProfileMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateAuthenticationProfile']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateAuthenticationProfile']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=CreateAuthenticationProfile']['post']>[0]
      options: Parameters<(typeof client)['#Action=CreateAuthenticationProfile']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionCreateAuthenticationProfileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=CreateAuthenticationProfile'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionCreateAuthenticationProfile<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateAuthenticationProfile']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateAuthenticationProfile']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=CreateAuthenticationProfile']['post']>[0]
          options: Parameters<(typeof client)['#Action=CreateAuthenticationProfile']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionCreateAuthenticationProfileMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionCreateClusterQueryKey(
  options: Parameters<(typeof client)['#Action=CreateCluster']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=CreateCluster', '/#Action=CreateCluster', keyArgs] as const
}

export function getActionCreateClusterQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateCluster']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateCluster']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=CreateCluster']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateCluster']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionCreateClusterQueryKey>
  >({
    queryKey: getActionCreateClusterQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=CreateCluster'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionCreateCluster<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateCluster']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateCluster']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateCluster']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionCreateClusterQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateCluster']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionCreateClusterQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionCreateCluster<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateCluster']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateCluster']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateCluster']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionCreateClusterQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateCluster']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionCreateClusterQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionCreateClusterMutationKey() {
  return ['#Action=CreateCluster', '/#Action=CreateCluster', 'POST'] as const
}

export function getPostActionCreateClusterMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateCluster']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateCluster']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=CreateCluster']['post']>[0]
      options: Parameters<(typeof client)['#Action=CreateCluster']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionCreateClusterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=CreateCluster'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionCreateCluster<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateCluster']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateCluster']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=CreateCluster']['post']>[0]
          options: Parameters<(typeof client)['#Action=CreateCluster']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionCreateClusterMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionCreateClusterParameterGroupQueryKey(
  options: Parameters<(typeof client)['#Action=CreateClusterParameterGroup']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=CreateClusterParameterGroup',
    '/#Action=CreateClusterParameterGroup',
    keyArgs,
  ] as const
}

export function getActionCreateClusterParameterGroupQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateClusterParameterGroup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateClusterParameterGroup']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=CreateClusterParameterGroup']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateClusterParameterGroup']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionCreateClusterParameterGroupQueryKey>
  >({
    queryKey: getActionCreateClusterParameterGroupQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=CreateClusterParameterGroup'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionCreateClusterParameterGroup<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateClusterParameterGroup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateClusterParameterGroup']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateClusterParameterGroup']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionCreateClusterParameterGroupQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateClusterParameterGroup']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionCreateClusterParameterGroupQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionCreateClusterParameterGroup<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateClusterParameterGroup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateClusterParameterGroup']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateClusterParameterGroup']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionCreateClusterParameterGroupQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateClusterParameterGroup']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionCreateClusterParameterGroupQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionCreateClusterParameterGroupMutationKey() {
  return [
    '#Action=CreateClusterParameterGroup',
    '/#Action=CreateClusterParameterGroup',
    'POST',
  ] as const
}

export function getPostActionCreateClusterParameterGroupMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateClusterParameterGroup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateClusterParameterGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=CreateClusterParameterGroup']['post']>[0]
      options: Parameters<(typeof client)['#Action=CreateClusterParameterGroup']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionCreateClusterParameterGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=CreateClusterParameterGroup'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionCreateClusterParameterGroup<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateClusterParameterGroup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateClusterParameterGroup']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=CreateClusterParameterGroup']['post']>[0]
          options: Parameters<(typeof client)['#Action=CreateClusterParameterGroup']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionCreateClusterParameterGroupMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionCreateClusterSecurityGroupQueryKey(
  options: Parameters<(typeof client)['#Action=CreateClusterSecurityGroup']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=CreateClusterSecurityGroup',
    '/#Action=CreateClusterSecurityGroup',
    keyArgs,
  ] as const
}

export function getActionCreateClusterSecurityGroupQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateClusterSecurityGroup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateClusterSecurityGroup']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=CreateClusterSecurityGroup']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateClusterSecurityGroup']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionCreateClusterSecurityGroupQueryKey>
  >({
    queryKey: getActionCreateClusterSecurityGroupQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=CreateClusterSecurityGroup'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionCreateClusterSecurityGroup<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateClusterSecurityGroup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateClusterSecurityGroup']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateClusterSecurityGroup']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionCreateClusterSecurityGroupQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateClusterSecurityGroup']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionCreateClusterSecurityGroupQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionCreateClusterSecurityGroup<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateClusterSecurityGroup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateClusterSecurityGroup']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateClusterSecurityGroup']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionCreateClusterSecurityGroupQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateClusterSecurityGroup']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionCreateClusterSecurityGroupQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionCreateClusterSecurityGroupMutationKey() {
  return [
    '#Action=CreateClusterSecurityGroup',
    '/#Action=CreateClusterSecurityGroup',
    'POST',
  ] as const
}

export function getPostActionCreateClusterSecurityGroupMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateClusterSecurityGroup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateClusterSecurityGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=CreateClusterSecurityGroup']['post']>[0]
      options: Parameters<(typeof client)['#Action=CreateClusterSecurityGroup']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionCreateClusterSecurityGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=CreateClusterSecurityGroup'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionCreateClusterSecurityGroup<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateClusterSecurityGroup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateClusterSecurityGroup']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=CreateClusterSecurityGroup']['post']>[0]
          options: Parameters<(typeof client)['#Action=CreateClusterSecurityGroup']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionCreateClusterSecurityGroupMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionCreateClusterSnapshotQueryKey(
  options: Parameters<(typeof client)['#Action=CreateClusterSnapshot']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=CreateClusterSnapshot', '/#Action=CreateClusterSnapshot', keyArgs] as const
}

export function getActionCreateClusterSnapshotQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateClusterSnapshot']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateClusterSnapshot']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=CreateClusterSnapshot']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateClusterSnapshot']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionCreateClusterSnapshotQueryKey>
  >({
    queryKey: getActionCreateClusterSnapshotQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=CreateClusterSnapshot'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionCreateClusterSnapshot<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateClusterSnapshot']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateClusterSnapshot']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateClusterSnapshot']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionCreateClusterSnapshotQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateClusterSnapshot']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionCreateClusterSnapshotQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionCreateClusterSnapshot<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateClusterSnapshot']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateClusterSnapshot']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateClusterSnapshot']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionCreateClusterSnapshotQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateClusterSnapshot']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionCreateClusterSnapshotQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionCreateClusterSnapshotMutationKey() {
  return ['#Action=CreateClusterSnapshot', '/#Action=CreateClusterSnapshot', 'POST'] as const
}

export function getPostActionCreateClusterSnapshotMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateClusterSnapshot']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateClusterSnapshot']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=CreateClusterSnapshot']['post']>[0]
      options: Parameters<(typeof client)['#Action=CreateClusterSnapshot']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionCreateClusterSnapshotMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=CreateClusterSnapshot'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionCreateClusterSnapshot<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateClusterSnapshot']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateClusterSnapshot']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=CreateClusterSnapshot']['post']>[0]
          options: Parameters<(typeof client)['#Action=CreateClusterSnapshot']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionCreateClusterSnapshotMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionCreateClusterSubnetGroupQueryKey(
  options: Parameters<(typeof client)['#Action=CreateClusterSubnetGroup']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=CreateClusterSubnetGroup', '/#Action=CreateClusterSubnetGroup', keyArgs] as const
}

export function getActionCreateClusterSubnetGroupQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateClusterSubnetGroup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateClusterSubnetGroup']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=CreateClusterSubnetGroup']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateClusterSubnetGroup']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionCreateClusterSubnetGroupQueryKey>
  >({
    queryKey: getActionCreateClusterSubnetGroupQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=CreateClusterSubnetGroup'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionCreateClusterSubnetGroup<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateClusterSubnetGroup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateClusterSubnetGroup']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateClusterSubnetGroup']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionCreateClusterSubnetGroupQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateClusterSubnetGroup']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionCreateClusterSubnetGroupQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionCreateClusterSubnetGroup<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateClusterSubnetGroup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateClusterSubnetGroup']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateClusterSubnetGroup']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionCreateClusterSubnetGroupQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateClusterSubnetGroup']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionCreateClusterSubnetGroupQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionCreateClusterSubnetGroupMutationKey() {
  return ['#Action=CreateClusterSubnetGroup', '/#Action=CreateClusterSubnetGroup', 'POST'] as const
}

export function getPostActionCreateClusterSubnetGroupMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateClusterSubnetGroup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateClusterSubnetGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=CreateClusterSubnetGroup']['post']>[0]
      options: Parameters<(typeof client)['#Action=CreateClusterSubnetGroup']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionCreateClusterSubnetGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=CreateClusterSubnetGroup'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionCreateClusterSubnetGroup<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateClusterSubnetGroup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateClusterSubnetGroup']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=CreateClusterSubnetGroup']['post']>[0]
          options: Parameters<(typeof client)['#Action=CreateClusterSubnetGroup']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionCreateClusterSubnetGroupMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionCreateEndpointAccessQueryKey(
  options: Parameters<(typeof client)['#Action=CreateEndpointAccess']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=CreateEndpointAccess', '/#Action=CreateEndpointAccess', keyArgs] as const
}

export function getActionCreateEndpointAccessQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateEndpointAccess']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateEndpointAccess']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=CreateEndpointAccess']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateEndpointAccess']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionCreateEndpointAccessQueryKey>
  >({
    queryKey: getActionCreateEndpointAccessQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=CreateEndpointAccess'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionCreateEndpointAccess<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateEndpointAccess']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateEndpointAccess']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateEndpointAccess']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionCreateEndpointAccessQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateEndpointAccess']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionCreateEndpointAccessQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionCreateEndpointAccess<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateEndpointAccess']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateEndpointAccess']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateEndpointAccess']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionCreateEndpointAccessQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateEndpointAccess']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionCreateEndpointAccessQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionCreateEndpointAccessMutationKey() {
  return ['#Action=CreateEndpointAccess', '/#Action=CreateEndpointAccess', 'POST'] as const
}

export function getPostActionCreateEndpointAccessMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateEndpointAccess']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateEndpointAccess']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=CreateEndpointAccess']['post']>[0]
      options: Parameters<(typeof client)['#Action=CreateEndpointAccess']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionCreateEndpointAccessMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=CreateEndpointAccess'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionCreateEndpointAccess<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateEndpointAccess']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateEndpointAccess']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=CreateEndpointAccess']['post']>[0]
          options: Parameters<(typeof client)['#Action=CreateEndpointAccess']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionCreateEndpointAccessMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionCreateEventSubscriptionQueryKey(
  options: Parameters<(typeof client)['#Action=CreateEventSubscription']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=CreateEventSubscription', '/#Action=CreateEventSubscription', keyArgs] as const
}

export function getActionCreateEventSubscriptionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateEventSubscription']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateEventSubscription']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=CreateEventSubscription']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateEventSubscription']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionCreateEventSubscriptionQueryKey>
  >({
    queryKey: getActionCreateEventSubscriptionQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=CreateEventSubscription'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionCreateEventSubscription<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateEventSubscription']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateEventSubscription']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateEventSubscription']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionCreateEventSubscriptionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateEventSubscription']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionCreateEventSubscriptionQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionCreateEventSubscription<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateEventSubscription']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateEventSubscription']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateEventSubscription']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionCreateEventSubscriptionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateEventSubscription']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionCreateEventSubscriptionQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionCreateEventSubscriptionMutationKey() {
  return ['#Action=CreateEventSubscription', '/#Action=CreateEventSubscription', 'POST'] as const
}

export function getPostActionCreateEventSubscriptionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateEventSubscription']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateEventSubscription']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=CreateEventSubscription']['post']>[0]
      options: Parameters<(typeof client)['#Action=CreateEventSubscription']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionCreateEventSubscriptionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=CreateEventSubscription'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionCreateEventSubscription<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateEventSubscription']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateEventSubscription']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=CreateEventSubscription']['post']>[0]
          options: Parameters<(typeof client)['#Action=CreateEventSubscription']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionCreateEventSubscriptionMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionCreateHsmClientCertificateQueryKey(
  options: Parameters<(typeof client)['#Action=CreateHsmClientCertificate']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=CreateHsmClientCertificate',
    '/#Action=CreateHsmClientCertificate',
    keyArgs,
  ] as const
}

export function getActionCreateHsmClientCertificateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateHsmClientCertificate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateHsmClientCertificate']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=CreateHsmClientCertificate']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateHsmClientCertificate']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionCreateHsmClientCertificateQueryKey>
  >({
    queryKey: getActionCreateHsmClientCertificateQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=CreateHsmClientCertificate'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionCreateHsmClientCertificate<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateHsmClientCertificate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateHsmClientCertificate']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateHsmClientCertificate']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionCreateHsmClientCertificateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateHsmClientCertificate']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionCreateHsmClientCertificateQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionCreateHsmClientCertificate<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateHsmClientCertificate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateHsmClientCertificate']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateHsmClientCertificate']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionCreateHsmClientCertificateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateHsmClientCertificate']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionCreateHsmClientCertificateQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionCreateHsmClientCertificateMutationKey() {
  return [
    '#Action=CreateHsmClientCertificate',
    '/#Action=CreateHsmClientCertificate',
    'POST',
  ] as const
}

export function getPostActionCreateHsmClientCertificateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateHsmClientCertificate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateHsmClientCertificate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=CreateHsmClientCertificate']['post']>[0]
      options: Parameters<(typeof client)['#Action=CreateHsmClientCertificate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionCreateHsmClientCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=CreateHsmClientCertificate'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionCreateHsmClientCertificate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateHsmClientCertificate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateHsmClientCertificate']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=CreateHsmClientCertificate']['post']>[0]
          options: Parameters<(typeof client)['#Action=CreateHsmClientCertificate']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionCreateHsmClientCertificateMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionCreateHsmConfigurationQueryKey(
  options: Parameters<(typeof client)['#Action=CreateHsmConfiguration']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=CreateHsmConfiguration', '/#Action=CreateHsmConfiguration', keyArgs] as const
}

export function getActionCreateHsmConfigurationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateHsmConfiguration']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateHsmConfiguration']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=CreateHsmConfiguration']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateHsmConfiguration']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionCreateHsmConfigurationQueryKey>
  >({
    queryKey: getActionCreateHsmConfigurationQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=CreateHsmConfiguration'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionCreateHsmConfiguration<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateHsmConfiguration']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateHsmConfiguration']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateHsmConfiguration']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionCreateHsmConfigurationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateHsmConfiguration']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionCreateHsmConfigurationQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionCreateHsmConfiguration<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateHsmConfiguration']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateHsmConfiguration']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateHsmConfiguration']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionCreateHsmConfigurationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateHsmConfiguration']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionCreateHsmConfigurationQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionCreateHsmConfigurationMutationKey() {
  return ['#Action=CreateHsmConfiguration', '/#Action=CreateHsmConfiguration', 'POST'] as const
}

export function getPostActionCreateHsmConfigurationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateHsmConfiguration']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateHsmConfiguration']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=CreateHsmConfiguration']['post']>[0]
      options: Parameters<(typeof client)['#Action=CreateHsmConfiguration']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionCreateHsmConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=CreateHsmConfiguration'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionCreateHsmConfiguration<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateHsmConfiguration']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateHsmConfiguration']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=CreateHsmConfiguration']['post']>[0]
          options: Parameters<(typeof client)['#Action=CreateHsmConfiguration']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionCreateHsmConfigurationMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionCreateScheduledActionQueryKey(
  options: Parameters<(typeof client)['#Action=CreateScheduledAction']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=CreateScheduledAction', '/#Action=CreateScheduledAction', keyArgs] as const
}

export function getActionCreateScheduledActionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateScheduledAction']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateScheduledAction']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=CreateScheduledAction']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateScheduledAction']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionCreateScheduledActionQueryKey>
  >({
    queryKey: getActionCreateScheduledActionQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=CreateScheduledAction'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionCreateScheduledAction<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateScheduledAction']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateScheduledAction']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateScheduledAction']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionCreateScheduledActionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateScheduledAction']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionCreateScheduledActionQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionCreateScheduledAction<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateScheduledAction']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateScheduledAction']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateScheduledAction']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionCreateScheduledActionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateScheduledAction']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionCreateScheduledActionQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionCreateScheduledActionMutationKey() {
  return ['#Action=CreateScheduledAction', '/#Action=CreateScheduledAction', 'POST'] as const
}

export function getPostActionCreateScheduledActionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateScheduledAction']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateScheduledAction']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=CreateScheduledAction']['post']>[0]
      options: Parameters<(typeof client)['#Action=CreateScheduledAction']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionCreateScheduledActionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=CreateScheduledAction'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionCreateScheduledAction<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateScheduledAction']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateScheduledAction']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=CreateScheduledAction']['post']>[0]
          options: Parameters<(typeof client)['#Action=CreateScheduledAction']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionCreateScheduledActionMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionCreateSnapshotCopyGrantQueryKey(
  options: Parameters<(typeof client)['#Action=CreateSnapshotCopyGrant']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=CreateSnapshotCopyGrant', '/#Action=CreateSnapshotCopyGrant', keyArgs] as const
}

export function getActionCreateSnapshotCopyGrantQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateSnapshotCopyGrant']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateSnapshotCopyGrant']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=CreateSnapshotCopyGrant']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateSnapshotCopyGrant']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionCreateSnapshotCopyGrantQueryKey>
  >({
    queryKey: getActionCreateSnapshotCopyGrantQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=CreateSnapshotCopyGrant'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionCreateSnapshotCopyGrant<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateSnapshotCopyGrant']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateSnapshotCopyGrant']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateSnapshotCopyGrant']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionCreateSnapshotCopyGrantQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateSnapshotCopyGrant']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionCreateSnapshotCopyGrantQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionCreateSnapshotCopyGrant<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateSnapshotCopyGrant']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateSnapshotCopyGrant']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateSnapshotCopyGrant']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionCreateSnapshotCopyGrantQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateSnapshotCopyGrant']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionCreateSnapshotCopyGrantQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionCreateSnapshotCopyGrantMutationKey() {
  return ['#Action=CreateSnapshotCopyGrant', '/#Action=CreateSnapshotCopyGrant', 'POST'] as const
}

export function getPostActionCreateSnapshotCopyGrantMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateSnapshotCopyGrant']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateSnapshotCopyGrant']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=CreateSnapshotCopyGrant']['post']>[0]
      options: Parameters<(typeof client)['#Action=CreateSnapshotCopyGrant']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionCreateSnapshotCopyGrantMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=CreateSnapshotCopyGrant'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionCreateSnapshotCopyGrant<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateSnapshotCopyGrant']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateSnapshotCopyGrant']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=CreateSnapshotCopyGrant']['post']>[0]
          options: Parameters<(typeof client)['#Action=CreateSnapshotCopyGrant']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionCreateSnapshotCopyGrantMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionCreateSnapshotScheduleQueryKey(
  options: Parameters<(typeof client)['#Action=CreateSnapshotSchedule']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=CreateSnapshotSchedule', '/#Action=CreateSnapshotSchedule', keyArgs] as const
}

export function getActionCreateSnapshotScheduleQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateSnapshotSchedule']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateSnapshotSchedule']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=CreateSnapshotSchedule']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateSnapshotSchedule']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionCreateSnapshotScheduleQueryKey>
  >({
    queryKey: getActionCreateSnapshotScheduleQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=CreateSnapshotSchedule'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionCreateSnapshotSchedule<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateSnapshotSchedule']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateSnapshotSchedule']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateSnapshotSchedule']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionCreateSnapshotScheduleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateSnapshotSchedule']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionCreateSnapshotScheduleQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionCreateSnapshotSchedule<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateSnapshotSchedule']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateSnapshotSchedule']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateSnapshotSchedule']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionCreateSnapshotScheduleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateSnapshotSchedule']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionCreateSnapshotScheduleQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionCreateSnapshotScheduleMutationKey() {
  return ['#Action=CreateSnapshotSchedule', '/#Action=CreateSnapshotSchedule', 'POST'] as const
}

export function getPostActionCreateSnapshotScheduleMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateSnapshotSchedule']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateSnapshotSchedule']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=CreateSnapshotSchedule']['post']>[0]
      options: Parameters<(typeof client)['#Action=CreateSnapshotSchedule']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionCreateSnapshotScheduleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=CreateSnapshotSchedule'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionCreateSnapshotSchedule<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateSnapshotSchedule']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateSnapshotSchedule']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=CreateSnapshotSchedule']['post']>[0]
          options: Parameters<(typeof client)['#Action=CreateSnapshotSchedule']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionCreateSnapshotScheduleMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionCreateTagsQueryKey(
  options: Parameters<(typeof client)['#Action=CreateTags']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=CreateTags', '/#Action=CreateTags', keyArgs] as const
}

export function getActionCreateTagsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateTags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateTags']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=CreateTags']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateTags']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionCreateTagsQueryKey>
  >({
    queryKey: getActionCreateTagsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=CreateTags'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionCreateTags<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateTags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateTags']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateTags']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionCreateTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateTags']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionCreateTagsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionCreateTags<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateTags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateTags']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateTags']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionCreateTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateTags']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionCreateTagsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionCreateTagsMutationKey() {
  return ['#Action=CreateTags', '/#Action=CreateTags', 'POST'] as const
}

export function getPostActionCreateTagsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateTags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateTags']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=CreateTags']['post']>[0]
      options: Parameters<(typeof client)['#Action=CreateTags']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionCreateTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=CreateTags'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionCreateTags<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateTags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateTags']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=CreateTags']['post']>[0]
          options: Parameters<(typeof client)['#Action=CreateTags']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionCreateTagsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionCreateUsageLimitQueryKey(
  options: Parameters<(typeof client)['#Action=CreateUsageLimit']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=CreateUsageLimit', '/#Action=CreateUsageLimit', keyArgs] as const
}

export function getActionCreateUsageLimitQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateUsageLimit']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateUsageLimit']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=CreateUsageLimit']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateUsageLimit']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionCreateUsageLimitQueryKey>
  >({
    queryKey: getActionCreateUsageLimitQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=CreateUsageLimit'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionCreateUsageLimit<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateUsageLimit']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateUsageLimit']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateUsageLimit']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionCreateUsageLimitQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateUsageLimit']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionCreateUsageLimitQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionCreateUsageLimit<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateUsageLimit']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateUsageLimit']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateUsageLimit']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionCreateUsageLimitQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateUsageLimit']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionCreateUsageLimitQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionCreateUsageLimitMutationKey() {
  return ['#Action=CreateUsageLimit', '/#Action=CreateUsageLimit', 'POST'] as const
}

export function getPostActionCreateUsageLimitMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateUsageLimit']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateUsageLimit']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=CreateUsageLimit']['post']>[0]
      options: Parameters<(typeof client)['#Action=CreateUsageLimit']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionCreateUsageLimitMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=CreateUsageLimit'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionCreateUsageLimit<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateUsageLimit']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateUsageLimit']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=CreateUsageLimit']['post']>[0]
          options: Parameters<(typeof client)['#Action=CreateUsageLimit']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionCreateUsageLimitMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionDeauthorizeDataShareQueryKey(
  options: Parameters<(typeof client)['#Action=DeauthorizeDataShare']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DeauthorizeDataShare', '/#Action=DeauthorizeDataShare', keyArgs] as const
}

export function getActionDeauthorizeDataShareQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeauthorizeDataShare']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeauthorizeDataShare']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DeauthorizeDataShare']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeauthorizeDataShare']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDeauthorizeDataShareQueryKey>
  >({
    queryKey: getActionDeauthorizeDataShareQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DeauthorizeDataShare'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDeauthorizeDataShare<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeauthorizeDataShare']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeauthorizeDataShare']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeauthorizeDataShare']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeauthorizeDataShareQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeauthorizeDataShare']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionDeauthorizeDataShareQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionDeauthorizeDataShare<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeauthorizeDataShare']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeauthorizeDataShare']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeauthorizeDataShare']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeauthorizeDataShareQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeauthorizeDataShare']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionDeauthorizeDataShareQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionDeauthorizeDataShareMutationKey() {
  return ['#Action=DeauthorizeDataShare', '/#Action=DeauthorizeDataShare', 'POST'] as const
}

export function getPostActionDeauthorizeDataShareMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeauthorizeDataShare']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeauthorizeDataShare']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DeauthorizeDataShare']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeauthorizeDataShare']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDeauthorizeDataShareMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DeauthorizeDataShare'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDeauthorizeDataShare<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeauthorizeDataShare']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeauthorizeDataShare']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DeauthorizeDataShare']['post']>[0]
          options: Parameters<(typeof client)['#Action=DeauthorizeDataShare']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDeauthorizeDataShareMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionDeleteAuthenticationProfileQueryKey(
  options: Parameters<(typeof client)['#Action=DeleteAuthenticationProfile']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DeleteAuthenticationProfile',
    '/#Action=DeleteAuthenticationProfile',
    keyArgs,
  ] as const
}

export function getActionDeleteAuthenticationProfileQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteAuthenticationProfile']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteAuthenticationProfile']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DeleteAuthenticationProfile']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteAuthenticationProfile']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDeleteAuthenticationProfileQueryKey>
  >({
    queryKey: getActionDeleteAuthenticationProfileQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DeleteAuthenticationProfile'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDeleteAuthenticationProfile<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteAuthenticationProfile']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteAuthenticationProfile']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteAuthenticationProfile']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeleteAuthenticationProfileQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteAuthenticationProfile']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionDeleteAuthenticationProfileQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionDeleteAuthenticationProfile<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteAuthenticationProfile']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteAuthenticationProfile']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteAuthenticationProfile']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeleteAuthenticationProfileQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteAuthenticationProfile']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionDeleteAuthenticationProfileQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionDeleteAuthenticationProfileMutationKey() {
  return [
    '#Action=DeleteAuthenticationProfile',
    '/#Action=DeleteAuthenticationProfile',
    'POST',
  ] as const
}

export function getPostActionDeleteAuthenticationProfileMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteAuthenticationProfile']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteAuthenticationProfile']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DeleteAuthenticationProfile']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteAuthenticationProfile']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDeleteAuthenticationProfileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DeleteAuthenticationProfile'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDeleteAuthenticationProfile<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteAuthenticationProfile']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteAuthenticationProfile']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DeleteAuthenticationProfile']['post']>[0]
          options: Parameters<(typeof client)['#Action=DeleteAuthenticationProfile']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDeleteAuthenticationProfileMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionDeleteClusterQueryKey(
  options: Parameters<(typeof client)['#Action=DeleteCluster']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DeleteCluster', '/#Action=DeleteCluster', keyArgs] as const
}

export function getActionDeleteClusterQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteCluster']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteCluster']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DeleteCluster']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteCluster']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDeleteClusterQueryKey>
  >({
    queryKey: getActionDeleteClusterQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DeleteCluster'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDeleteCluster<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteCluster']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteCluster']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteCluster']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeleteClusterQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteCluster']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionDeleteClusterQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionDeleteCluster<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteCluster']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteCluster']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteCluster']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeleteClusterQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteCluster']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionDeleteClusterQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionDeleteClusterMutationKey() {
  return ['#Action=DeleteCluster', '/#Action=DeleteCluster', 'POST'] as const
}

export function getPostActionDeleteClusterMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteCluster']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteCluster']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DeleteCluster']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteCluster']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDeleteClusterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DeleteCluster'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDeleteCluster<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteCluster']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteCluster']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DeleteCluster']['post']>[0]
          options: Parameters<(typeof client)['#Action=DeleteCluster']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDeleteClusterMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionDeleteClusterParameterGroupQueryKey(
  options: Parameters<(typeof client)['#Action=DeleteClusterParameterGroup']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DeleteClusterParameterGroup',
    '/#Action=DeleteClusterParameterGroup',
    keyArgs,
  ] as const
}

export function getActionDeleteClusterParameterGroupQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteClusterParameterGroup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteClusterParameterGroup']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DeleteClusterParameterGroup']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteClusterParameterGroup']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDeleteClusterParameterGroupQueryKey>
  >({
    queryKey: getActionDeleteClusterParameterGroupQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DeleteClusterParameterGroup'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDeleteClusterParameterGroup<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteClusterParameterGroup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteClusterParameterGroup']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteClusterParameterGroup']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeleteClusterParameterGroupQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteClusterParameterGroup']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionDeleteClusterParameterGroupQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionDeleteClusterParameterGroup<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteClusterParameterGroup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteClusterParameterGroup']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteClusterParameterGroup']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeleteClusterParameterGroupQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteClusterParameterGroup']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionDeleteClusterParameterGroupQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionDeleteClusterParameterGroupMutationKey() {
  return [
    '#Action=DeleteClusterParameterGroup',
    '/#Action=DeleteClusterParameterGroup',
    'POST',
  ] as const
}

export function getPostActionDeleteClusterParameterGroupMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteClusterParameterGroup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteClusterParameterGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DeleteClusterParameterGroup']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteClusterParameterGroup']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDeleteClusterParameterGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DeleteClusterParameterGroup'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDeleteClusterParameterGroup<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteClusterParameterGroup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteClusterParameterGroup']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DeleteClusterParameterGroup']['post']>[0]
          options: Parameters<(typeof client)['#Action=DeleteClusterParameterGroup']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDeleteClusterParameterGroupMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionDeleteClusterSecurityGroupQueryKey(
  options: Parameters<(typeof client)['#Action=DeleteClusterSecurityGroup']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DeleteClusterSecurityGroup',
    '/#Action=DeleteClusterSecurityGroup',
    keyArgs,
  ] as const
}

export function getActionDeleteClusterSecurityGroupQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteClusterSecurityGroup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteClusterSecurityGroup']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DeleteClusterSecurityGroup']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteClusterSecurityGroup']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDeleteClusterSecurityGroupQueryKey>
  >({
    queryKey: getActionDeleteClusterSecurityGroupQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DeleteClusterSecurityGroup'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDeleteClusterSecurityGroup<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteClusterSecurityGroup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteClusterSecurityGroup']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteClusterSecurityGroup']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeleteClusterSecurityGroupQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteClusterSecurityGroup']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionDeleteClusterSecurityGroupQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionDeleteClusterSecurityGroup<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteClusterSecurityGroup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteClusterSecurityGroup']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteClusterSecurityGroup']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeleteClusterSecurityGroupQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteClusterSecurityGroup']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionDeleteClusterSecurityGroupQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionDeleteClusterSecurityGroupMutationKey() {
  return [
    '#Action=DeleteClusterSecurityGroup',
    '/#Action=DeleteClusterSecurityGroup',
    'POST',
  ] as const
}

export function getPostActionDeleteClusterSecurityGroupMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteClusterSecurityGroup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteClusterSecurityGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DeleteClusterSecurityGroup']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteClusterSecurityGroup']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDeleteClusterSecurityGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DeleteClusterSecurityGroup'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDeleteClusterSecurityGroup<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteClusterSecurityGroup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteClusterSecurityGroup']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DeleteClusterSecurityGroup']['post']>[0]
          options: Parameters<(typeof client)['#Action=DeleteClusterSecurityGroup']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDeleteClusterSecurityGroupMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionDeleteClusterSnapshotQueryKey(
  options: Parameters<(typeof client)['#Action=DeleteClusterSnapshot']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DeleteClusterSnapshot', '/#Action=DeleteClusterSnapshot', keyArgs] as const
}

export function getActionDeleteClusterSnapshotQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteClusterSnapshot']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteClusterSnapshot']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DeleteClusterSnapshot']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteClusterSnapshot']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDeleteClusterSnapshotQueryKey>
  >({
    queryKey: getActionDeleteClusterSnapshotQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DeleteClusterSnapshot'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDeleteClusterSnapshot<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteClusterSnapshot']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteClusterSnapshot']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteClusterSnapshot']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeleteClusterSnapshotQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteClusterSnapshot']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionDeleteClusterSnapshotQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionDeleteClusterSnapshot<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteClusterSnapshot']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteClusterSnapshot']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteClusterSnapshot']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeleteClusterSnapshotQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteClusterSnapshot']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionDeleteClusterSnapshotQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionDeleteClusterSnapshotMutationKey() {
  return ['#Action=DeleteClusterSnapshot', '/#Action=DeleteClusterSnapshot', 'POST'] as const
}

export function getPostActionDeleteClusterSnapshotMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteClusterSnapshot']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteClusterSnapshot']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DeleteClusterSnapshot']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteClusterSnapshot']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDeleteClusterSnapshotMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DeleteClusterSnapshot'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDeleteClusterSnapshot<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteClusterSnapshot']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteClusterSnapshot']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DeleteClusterSnapshot']['post']>[0]
          options: Parameters<(typeof client)['#Action=DeleteClusterSnapshot']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDeleteClusterSnapshotMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionDeleteClusterSubnetGroupQueryKey(
  options: Parameters<(typeof client)['#Action=DeleteClusterSubnetGroup']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DeleteClusterSubnetGroup', '/#Action=DeleteClusterSubnetGroup', keyArgs] as const
}

export function getActionDeleteClusterSubnetGroupQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteClusterSubnetGroup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteClusterSubnetGroup']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DeleteClusterSubnetGroup']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteClusterSubnetGroup']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDeleteClusterSubnetGroupQueryKey>
  >({
    queryKey: getActionDeleteClusterSubnetGroupQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DeleteClusterSubnetGroup'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDeleteClusterSubnetGroup<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteClusterSubnetGroup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteClusterSubnetGroup']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteClusterSubnetGroup']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeleteClusterSubnetGroupQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteClusterSubnetGroup']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionDeleteClusterSubnetGroupQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionDeleteClusterSubnetGroup<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteClusterSubnetGroup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteClusterSubnetGroup']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteClusterSubnetGroup']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeleteClusterSubnetGroupQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteClusterSubnetGroup']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionDeleteClusterSubnetGroupQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionDeleteClusterSubnetGroupMutationKey() {
  return ['#Action=DeleteClusterSubnetGroup', '/#Action=DeleteClusterSubnetGroup', 'POST'] as const
}

export function getPostActionDeleteClusterSubnetGroupMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteClusterSubnetGroup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteClusterSubnetGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DeleteClusterSubnetGroup']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteClusterSubnetGroup']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDeleteClusterSubnetGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DeleteClusterSubnetGroup'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDeleteClusterSubnetGroup<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteClusterSubnetGroup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteClusterSubnetGroup']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DeleteClusterSubnetGroup']['post']>[0]
          options: Parameters<(typeof client)['#Action=DeleteClusterSubnetGroup']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDeleteClusterSubnetGroupMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionDeleteEndpointAccessQueryKey(
  options: Parameters<(typeof client)['#Action=DeleteEndpointAccess']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DeleteEndpointAccess', '/#Action=DeleteEndpointAccess', keyArgs] as const
}

export function getActionDeleteEndpointAccessQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteEndpointAccess']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteEndpointAccess']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DeleteEndpointAccess']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteEndpointAccess']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDeleteEndpointAccessQueryKey>
  >({
    queryKey: getActionDeleteEndpointAccessQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DeleteEndpointAccess'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDeleteEndpointAccess<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteEndpointAccess']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteEndpointAccess']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteEndpointAccess']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeleteEndpointAccessQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteEndpointAccess']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionDeleteEndpointAccessQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionDeleteEndpointAccess<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteEndpointAccess']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteEndpointAccess']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteEndpointAccess']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeleteEndpointAccessQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteEndpointAccess']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionDeleteEndpointAccessQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionDeleteEndpointAccessMutationKey() {
  return ['#Action=DeleteEndpointAccess', '/#Action=DeleteEndpointAccess', 'POST'] as const
}

export function getPostActionDeleteEndpointAccessMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteEndpointAccess']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteEndpointAccess']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DeleteEndpointAccess']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteEndpointAccess']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDeleteEndpointAccessMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DeleteEndpointAccess'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDeleteEndpointAccess<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteEndpointAccess']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteEndpointAccess']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DeleteEndpointAccess']['post']>[0]
          options: Parameters<(typeof client)['#Action=DeleteEndpointAccess']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDeleteEndpointAccessMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionDeleteEventSubscriptionQueryKey(
  options: Parameters<(typeof client)['#Action=DeleteEventSubscription']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DeleteEventSubscription', '/#Action=DeleteEventSubscription', keyArgs] as const
}

export function getActionDeleteEventSubscriptionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteEventSubscription']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteEventSubscription']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DeleteEventSubscription']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteEventSubscription']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDeleteEventSubscriptionQueryKey>
  >({
    queryKey: getActionDeleteEventSubscriptionQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DeleteEventSubscription'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDeleteEventSubscription<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteEventSubscription']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteEventSubscription']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteEventSubscription']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeleteEventSubscriptionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteEventSubscription']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionDeleteEventSubscriptionQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionDeleteEventSubscription<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteEventSubscription']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteEventSubscription']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteEventSubscription']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeleteEventSubscriptionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteEventSubscription']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionDeleteEventSubscriptionQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionDeleteEventSubscriptionMutationKey() {
  return ['#Action=DeleteEventSubscription', '/#Action=DeleteEventSubscription', 'POST'] as const
}

export function getPostActionDeleteEventSubscriptionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteEventSubscription']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteEventSubscription']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DeleteEventSubscription']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteEventSubscription']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDeleteEventSubscriptionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DeleteEventSubscription'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDeleteEventSubscription<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteEventSubscription']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteEventSubscription']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DeleteEventSubscription']['post']>[0]
          options: Parameters<(typeof client)['#Action=DeleteEventSubscription']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDeleteEventSubscriptionMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionDeleteHsmClientCertificateQueryKey(
  options: Parameters<(typeof client)['#Action=DeleteHsmClientCertificate']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DeleteHsmClientCertificate',
    '/#Action=DeleteHsmClientCertificate',
    keyArgs,
  ] as const
}

export function getActionDeleteHsmClientCertificateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteHsmClientCertificate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteHsmClientCertificate']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DeleteHsmClientCertificate']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteHsmClientCertificate']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDeleteHsmClientCertificateQueryKey>
  >({
    queryKey: getActionDeleteHsmClientCertificateQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DeleteHsmClientCertificate'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDeleteHsmClientCertificate<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteHsmClientCertificate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteHsmClientCertificate']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteHsmClientCertificate']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeleteHsmClientCertificateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteHsmClientCertificate']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionDeleteHsmClientCertificateQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionDeleteHsmClientCertificate<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteHsmClientCertificate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteHsmClientCertificate']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteHsmClientCertificate']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeleteHsmClientCertificateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteHsmClientCertificate']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionDeleteHsmClientCertificateQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionDeleteHsmClientCertificateMutationKey() {
  return [
    '#Action=DeleteHsmClientCertificate',
    '/#Action=DeleteHsmClientCertificate',
    'POST',
  ] as const
}

export function getPostActionDeleteHsmClientCertificateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteHsmClientCertificate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteHsmClientCertificate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DeleteHsmClientCertificate']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteHsmClientCertificate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDeleteHsmClientCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DeleteHsmClientCertificate'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDeleteHsmClientCertificate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteHsmClientCertificate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteHsmClientCertificate']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DeleteHsmClientCertificate']['post']>[0]
          options: Parameters<(typeof client)['#Action=DeleteHsmClientCertificate']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDeleteHsmClientCertificateMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionDeleteHsmConfigurationQueryKey(
  options: Parameters<(typeof client)['#Action=DeleteHsmConfiguration']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DeleteHsmConfiguration', '/#Action=DeleteHsmConfiguration', keyArgs] as const
}

export function getActionDeleteHsmConfigurationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteHsmConfiguration']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteHsmConfiguration']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DeleteHsmConfiguration']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteHsmConfiguration']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDeleteHsmConfigurationQueryKey>
  >({
    queryKey: getActionDeleteHsmConfigurationQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DeleteHsmConfiguration'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDeleteHsmConfiguration<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteHsmConfiguration']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteHsmConfiguration']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteHsmConfiguration']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeleteHsmConfigurationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteHsmConfiguration']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionDeleteHsmConfigurationQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionDeleteHsmConfiguration<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteHsmConfiguration']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteHsmConfiguration']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteHsmConfiguration']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeleteHsmConfigurationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteHsmConfiguration']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionDeleteHsmConfigurationQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionDeleteHsmConfigurationMutationKey() {
  return ['#Action=DeleteHsmConfiguration', '/#Action=DeleteHsmConfiguration', 'POST'] as const
}

export function getPostActionDeleteHsmConfigurationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteHsmConfiguration']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteHsmConfiguration']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DeleteHsmConfiguration']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteHsmConfiguration']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDeleteHsmConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DeleteHsmConfiguration'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDeleteHsmConfiguration<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteHsmConfiguration']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteHsmConfiguration']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DeleteHsmConfiguration']['post']>[0]
          options: Parameters<(typeof client)['#Action=DeleteHsmConfiguration']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDeleteHsmConfigurationMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionDeletePartnerQueryKey(
  options: Parameters<(typeof client)['#Action=DeletePartner']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DeletePartner', '/#Action=DeletePartner', keyArgs] as const
}

export function getActionDeletePartnerQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeletePartner']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeletePartner']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DeletePartner']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeletePartner']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDeletePartnerQueryKey>
  >({
    queryKey: getActionDeletePartnerQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DeletePartner'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDeletePartner<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeletePartner']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeletePartner']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeletePartner']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeletePartnerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeletePartner']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionDeletePartnerQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionDeletePartner<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeletePartner']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeletePartner']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeletePartner']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeletePartnerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeletePartner']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionDeletePartnerQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionDeletePartnerMutationKey() {
  return ['#Action=DeletePartner', '/#Action=DeletePartner', 'POST'] as const
}

export function getPostActionDeletePartnerMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeletePartner']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeletePartner']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DeletePartner']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeletePartner']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDeletePartnerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DeletePartner'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDeletePartner<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeletePartner']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeletePartner']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DeletePartner']['post']>[0]
          options: Parameters<(typeof client)['#Action=DeletePartner']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDeletePartnerMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionDeleteScheduledActionQueryKey(
  options: Parameters<(typeof client)['#Action=DeleteScheduledAction']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DeleteScheduledAction', '/#Action=DeleteScheduledAction', keyArgs] as const
}

export function getActionDeleteScheduledActionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteScheduledAction']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteScheduledAction']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DeleteScheduledAction']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteScheduledAction']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDeleteScheduledActionQueryKey>
  >({
    queryKey: getActionDeleteScheduledActionQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DeleteScheduledAction'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDeleteScheduledAction<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteScheduledAction']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteScheduledAction']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteScheduledAction']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeleteScheduledActionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteScheduledAction']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionDeleteScheduledActionQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionDeleteScheduledAction<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteScheduledAction']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteScheduledAction']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteScheduledAction']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeleteScheduledActionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteScheduledAction']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionDeleteScheduledActionQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionDeleteScheduledActionMutationKey() {
  return ['#Action=DeleteScheduledAction', '/#Action=DeleteScheduledAction', 'POST'] as const
}

export function getPostActionDeleteScheduledActionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteScheduledAction']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteScheduledAction']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DeleteScheduledAction']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteScheduledAction']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDeleteScheduledActionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DeleteScheduledAction'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDeleteScheduledAction<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteScheduledAction']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteScheduledAction']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DeleteScheduledAction']['post']>[0]
          options: Parameters<(typeof client)['#Action=DeleteScheduledAction']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDeleteScheduledActionMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionDeleteSnapshotCopyGrantQueryKey(
  options: Parameters<(typeof client)['#Action=DeleteSnapshotCopyGrant']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DeleteSnapshotCopyGrant', '/#Action=DeleteSnapshotCopyGrant', keyArgs] as const
}

export function getActionDeleteSnapshotCopyGrantQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteSnapshotCopyGrant']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteSnapshotCopyGrant']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DeleteSnapshotCopyGrant']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteSnapshotCopyGrant']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDeleteSnapshotCopyGrantQueryKey>
  >({
    queryKey: getActionDeleteSnapshotCopyGrantQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DeleteSnapshotCopyGrant'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDeleteSnapshotCopyGrant<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteSnapshotCopyGrant']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteSnapshotCopyGrant']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteSnapshotCopyGrant']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeleteSnapshotCopyGrantQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteSnapshotCopyGrant']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionDeleteSnapshotCopyGrantQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionDeleteSnapshotCopyGrant<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteSnapshotCopyGrant']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteSnapshotCopyGrant']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteSnapshotCopyGrant']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeleteSnapshotCopyGrantQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteSnapshotCopyGrant']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionDeleteSnapshotCopyGrantQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionDeleteSnapshotCopyGrantMutationKey() {
  return ['#Action=DeleteSnapshotCopyGrant', '/#Action=DeleteSnapshotCopyGrant', 'POST'] as const
}

export function getPostActionDeleteSnapshotCopyGrantMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteSnapshotCopyGrant']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteSnapshotCopyGrant']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DeleteSnapshotCopyGrant']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteSnapshotCopyGrant']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDeleteSnapshotCopyGrantMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DeleteSnapshotCopyGrant'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDeleteSnapshotCopyGrant<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteSnapshotCopyGrant']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteSnapshotCopyGrant']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DeleteSnapshotCopyGrant']['post']>[0]
          options: Parameters<(typeof client)['#Action=DeleteSnapshotCopyGrant']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDeleteSnapshotCopyGrantMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionDeleteSnapshotScheduleQueryKey(
  options: Parameters<(typeof client)['#Action=DeleteSnapshotSchedule']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DeleteSnapshotSchedule', '/#Action=DeleteSnapshotSchedule', keyArgs] as const
}

export function getActionDeleteSnapshotScheduleQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteSnapshotSchedule']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteSnapshotSchedule']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DeleteSnapshotSchedule']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteSnapshotSchedule']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDeleteSnapshotScheduleQueryKey>
  >({
    queryKey: getActionDeleteSnapshotScheduleQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DeleteSnapshotSchedule'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDeleteSnapshotSchedule<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteSnapshotSchedule']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteSnapshotSchedule']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteSnapshotSchedule']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeleteSnapshotScheduleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteSnapshotSchedule']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionDeleteSnapshotScheduleQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionDeleteSnapshotSchedule<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteSnapshotSchedule']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteSnapshotSchedule']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteSnapshotSchedule']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeleteSnapshotScheduleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteSnapshotSchedule']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionDeleteSnapshotScheduleQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionDeleteSnapshotScheduleMutationKey() {
  return ['#Action=DeleteSnapshotSchedule', '/#Action=DeleteSnapshotSchedule', 'POST'] as const
}

export function getPostActionDeleteSnapshotScheduleMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteSnapshotSchedule']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteSnapshotSchedule']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DeleteSnapshotSchedule']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteSnapshotSchedule']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDeleteSnapshotScheduleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DeleteSnapshotSchedule'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDeleteSnapshotSchedule<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteSnapshotSchedule']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteSnapshotSchedule']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DeleteSnapshotSchedule']['post']>[0]
          options: Parameters<(typeof client)['#Action=DeleteSnapshotSchedule']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDeleteSnapshotScheduleMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionDeleteTagsQueryKey(
  options: Parameters<(typeof client)['#Action=DeleteTags']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DeleteTags', '/#Action=DeleteTags', keyArgs] as const
}

export function getActionDeleteTagsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteTags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteTags']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DeleteTags']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteTags']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDeleteTagsQueryKey>
  >({
    queryKey: getActionDeleteTagsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DeleteTags'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDeleteTags<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteTags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteTags']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteTags']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeleteTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteTags']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionDeleteTagsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionDeleteTags<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteTags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteTags']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteTags']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeleteTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteTags']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionDeleteTagsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionDeleteTagsMutationKey() {
  return ['#Action=DeleteTags', '/#Action=DeleteTags', 'POST'] as const
}

export function getPostActionDeleteTagsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteTags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteTags']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DeleteTags']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteTags']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDeleteTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DeleteTags'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDeleteTags<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteTags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteTags']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DeleteTags']['post']>[0]
          options: Parameters<(typeof client)['#Action=DeleteTags']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDeleteTagsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionDeleteUsageLimitQueryKey(
  options: Parameters<(typeof client)['#Action=DeleteUsageLimit']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DeleteUsageLimit', '/#Action=DeleteUsageLimit', keyArgs] as const
}

export function getActionDeleteUsageLimitQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteUsageLimit']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteUsageLimit']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DeleteUsageLimit']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteUsageLimit']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDeleteUsageLimitQueryKey>
  >({
    queryKey: getActionDeleteUsageLimitQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DeleteUsageLimit'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDeleteUsageLimit<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteUsageLimit']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteUsageLimit']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteUsageLimit']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeleteUsageLimitQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteUsageLimit']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionDeleteUsageLimitQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionDeleteUsageLimit<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteUsageLimit']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteUsageLimit']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteUsageLimit']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeleteUsageLimitQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteUsageLimit']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionDeleteUsageLimitQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionDeleteUsageLimitMutationKey() {
  return ['#Action=DeleteUsageLimit', '/#Action=DeleteUsageLimit', 'POST'] as const
}

export function getPostActionDeleteUsageLimitMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteUsageLimit']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteUsageLimit']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DeleteUsageLimit']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteUsageLimit']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDeleteUsageLimitMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DeleteUsageLimit'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDeleteUsageLimit<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteUsageLimit']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteUsageLimit']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DeleteUsageLimit']['post']>[0]
          options: Parameters<(typeof client)['#Action=DeleteUsageLimit']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDeleteUsageLimitMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionDescribeAccountAttributesQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeAccountAttributes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DescribeAccountAttributes',
    '/#Action=DescribeAccountAttributes',
    keyArgs,
  ] as const
}

export function getActionDescribeAccountAttributesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeAccountAttributes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeAccountAttributes']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribeAccountAttributes']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeAccountAttributes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribeAccountAttributesQueryKey>
  >({
    queryKey: getActionDescribeAccountAttributesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribeAccountAttributes'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDescribeAccountAttributes<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeAccountAttributes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeAccountAttributes']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeAccountAttributes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeAccountAttributesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeAccountAttributes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionDescribeAccountAttributesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionDescribeAccountAttributes<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeAccountAttributes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeAccountAttributes']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeAccountAttributes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeAccountAttributesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeAccountAttributes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionDescribeAccountAttributesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionDescribeAccountAttributesMutationKey() {
  return [
    '#Action=DescribeAccountAttributes',
    '/#Action=DescribeAccountAttributes',
    'POST',
  ] as const
}

export function getPostActionDescribeAccountAttributesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeAccountAttributes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeAccountAttributes']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeAccountAttributes']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeAccountAttributes']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeAccountAttributesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeAccountAttributes'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDescribeAccountAttributes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeAccountAttributes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeAccountAttributes']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DescribeAccountAttributes']['post']>[0]
          options: Parameters<(typeof client)['#Action=DescribeAccountAttributes']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDescribeAccountAttributesMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionDescribeAuthenticationProfilesQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeAuthenticationProfiles']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DescribeAuthenticationProfiles',
    '/#Action=DescribeAuthenticationProfiles',
    keyArgs,
  ] as const
}

export function getActionDescribeAuthenticationProfilesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeAuthenticationProfiles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeAuthenticationProfiles']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribeAuthenticationProfiles']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeAuthenticationProfiles']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribeAuthenticationProfilesQueryKey>
  >({
    queryKey: getActionDescribeAuthenticationProfilesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribeAuthenticationProfiles'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDescribeAuthenticationProfiles<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeAuthenticationProfiles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeAuthenticationProfiles']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeAuthenticationProfiles']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeAuthenticationProfilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeAuthenticationProfiles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionDescribeAuthenticationProfilesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionDescribeAuthenticationProfiles<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeAuthenticationProfiles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeAuthenticationProfiles']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeAuthenticationProfiles']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeAuthenticationProfilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeAuthenticationProfiles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionDescribeAuthenticationProfilesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionDescribeAuthenticationProfilesMutationKey() {
  return [
    '#Action=DescribeAuthenticationProfiles',
    '/#Action=DescribeAuthenticationProfiles',
    'POST',
  ] as const
}

export function getPostActionDescribeAuthenticationProfilesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeAuthenticationProfiles']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeAuthenticationProfiles']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeAuthenticationProfiles']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeAuthenticationProfiles']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeAuthenticationProfilesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeAuthenticationProfiles'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDescribeAuthenticationProfiles<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeAuthenticationProfiles']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeAuthenticationProfiles']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DescribeAuthenticationProfiles']['post']>[0]
          options: Parameters<(typeof client)['#Action=DescribeAuthenticationProfiles']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDescribeAuthenticationProfilesMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionDescribeClusterDbRevisionsQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeClusterDbRevisions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DescribeClusterDbRevisions',
    '/#Action=DescribeClusterDbRevisions',
    keyArgs,
  ] as const
}

export function getActionDescribeClusterDbRevisionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeClusterDbRevisions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeClusterDbRevisions']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribeClusterDbRevisions']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeClusterDbRevisions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribeClusterDbRevisionsQueryKey>
  >({
    queryKey: getActionDescribeClusterDbRevisionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribeClusterDbRevisions'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDescribeClusterDbRevisions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeClusterDbRevisions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeClusterDbRevisions']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeClusterDbRevisions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeClusterDbRevisionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeClusterDbRevisions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionDescribeClusterDbRevisionsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionDescribeClusterDbRevisions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeClusterDbRevisions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeClusterDbRevisions']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeClusterDbRevisions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeClusterDbRevisionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeClusterDbRevisions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionDescribeClusterDbRevisionsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionDescribeClusterDbRevisionsMutationKey() {
  return [
    '#Action=DescribeClusterDbRevisions',
    '/#Action=DescribeClusterDbRevisions',
    'POST',
  ] as const
}

export function getPostActionDescribeClusterDbRevisionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeClusterDbRevisions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeClusterDbRevisions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeClusterDbRevisions']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeClusterDbRevisions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeClusterDbRevisionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeClusterDbRevisions'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDescribeClusterDbRevisions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeClusterDbRevisions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeClusterDbRevisions']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DescribeClusterDbRevisions']['post']>[0]
          options: Parameters<(typeof client)['#Action=DescribeClusterDbRevisions']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDescribeClusterDbRevisionsMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionDescribeClusterParameterGroupsQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeClusterParameterGroups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DescribeClusterParameterGroups',
    '/#Action=DescribeClusterParameterGroups',
    keyArgs,
  ] as const
}

export function getActionDescribeClusterParameterGroupsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeClusterParameterGroups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeClusterParameterGroups']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribeClusterParameterGroups']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeClusterParameterGroups']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribeClusterParameterGroupsQueryKey>
  >({
    queryKey: getActionDescribeClusterParameterGroupsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribeClusterParameterGroups'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDescribeClusterParameterGroups<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeClusterParameterGroups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeClusterParameterGroups']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeClusterParameterGroups']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeClusterParameterGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeClusterParameterGroups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionDescribeClusterParameterGroupsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionDescribeClusterParameterGroups<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeClusterParameterGroups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeClusterParameterGroups']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeClusterParameterGroups']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeClusterParameterGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeClusterParameterGroups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionDescribeClusterParameterGroupsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionDescribeClusterParameterGroupsMutationKey() {
  return [
    '#Action=DescribeClusterParameterGroups',
    '/#Action=DescribeClusterParameterGroups',
    'POST',
  ] as const
}

export function getPostActionDescribeClusterParameterGroupsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeClusterParameterGroups']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeClusterParameterGroups']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeClusterParameterGroups']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeClusterParameterGroups']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeClusterParameterGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeClusterParameterGroups'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDescribeClusterParameterGroups<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeClusterParameterGroups']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeClusterParameterGroups']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DescribeClusterParameterGroups']['post']>[0]
          options: Parameters<(typeof client)['#Action=DescribeClusterParameterGroups']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDescribeClusterParameterGroupsMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionDescribeClusterParametersQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeClusterParameters']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DescribeClusterParameters',
    '/#Action=DescribeClusterParameters',
    keyArgs,
  ] as const
}

export function getActionDescribeClusterParametersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeClusterParameters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeClusterParameters']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribeClusterParameters']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeClusterParameters']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribeClusterParametersQueryKey>
  >({
    queryKey: getActionDescribeClusterParametersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribeClusterParameters'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDescribeClusterParameters<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeClusterParameters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeClusterParameters']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeClusterParameters']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeClusterParametersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeClusterParameters']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionDescribeClusterParametersQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionDescribeClusterParameters<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeClusterParameters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeClusterParameters']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeClusterParameters']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeClusterParametersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeClusterParameters']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionDescribeClusterParametersQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionDescribeClusterParametersMutationKey() {
  return [
    '#Action=DescribeClusterParameters',
    '/#Action=DescribeClusterParameters',
    'POST',
  ] as const
}

export function getPostActionDescribeClusterParametersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeClusterParameters']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeClusterParameters']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeClusterParameters']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeClusterParameters']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeClusterParametersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeClusterParameters'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDescribeClusterParameters<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeClusterParameters']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeClusterParameters']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DescribeClusterParameters']['post']>[0]
          options: Parameters<(typeof client)['#Action=DescribeClusterParameters']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDescribeClusterParametersMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionDescribeClusterSecurityGroupsQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeClusterSecurityGroups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DescribeClusterSecurityGroups',
    '/#Action=DescribeClusterSecurityGroups',
    keyArgs,
  ] as const
}

export function getActionDescribeClusterSecurityGroupsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeClusterSecurityGroups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeClusterSecurityGroups']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribeClusterSecurityGroups']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeClusterSecurityGroups']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribeClusterSecurityGroupsQueryKey>
  >({
    queryKey: getActionDescribeClusterSecurityGroupsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribeClusterSecurityGroups'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDescribeClusterSecurityGroups<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeClusterSecurityGroups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeClusterSecurityGroups']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeClusterSecurityGroups']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeClusterSecurityGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeClusterSecurityGroups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionDescribeClusterSecurityGroupsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionDescribeClusterSecurityGroups<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeClusterSecurityGroups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeClusterSecurityGroups']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeClusterSecurityGroups']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeClusterSecurityGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeClusterSecurityGroups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionDescribeClusterSecurityGroupsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionDescribeClusterSecurityGroupsMutationKey() {
  return [
    '#Action=DescribeClusterSecurityGroups',
    '/#Action=DescribeClusterSecurityGroups',
    'POST',
  ] as const
}

export function getPostActionDescribeClusterSecurityGroupsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeClusterSecurityGroups']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeClusterSecurityGroups']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeClusterSecurityGroups']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeClusterSecurityGroups']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeClusterSecurityGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeClusterSecurityGroups'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDescribeClusterSecurityGroups<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeClusterSecurityGroups']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeClusterSecurityGroups']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DescribeClusterSecurityGroups']['post']>[0]
          options: Parameters<(typeof client)['#Action=DescribeClusterSecurityGroups']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDescribeClusterSecurityGroupsMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionDescribeClusterSnapshotsQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeClusterSnapshots']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DescribeClusterSnapshots', '/#Action=DescribeClusterSnapshots', keyArgs] as const
}

export function getActionDescribeClusterSnapshotsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeClusterSnapshots']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeClusterSnapshots']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribeClusterSnapshots']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeClusterSnapshots']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribeClusterSnapshotsQueryKey>
  >({
    queryKey: getActionDescribeClusterSnapshotsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribeClusterSnapshots'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDescribeClusterSnapshots<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeClusterSnapshots']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeClusterSnapshots']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeClusterSnapshots']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeClusterSnapshotsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeClusterSnapshots']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionDescribeClusterSnapshotsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionDescribeClusterSnapshots<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeClusterSnapshots']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeClusterSnapshots']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeClusterSnapshots']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeClusterSnapshotsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeClusterSnapshots']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionDescribeClusterSnapshotsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionDescribeClusterSnapshotsMutationKey() {
  return ['#Action=DescribeClusterSnapshots', '/#Action=DescribeClusterSnapshots', 'POST'] as const
}

export function getPostActionDescribeClusterSnapshotsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeClusterSnapshots']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeClusterSnapshots']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeClusterSnapshots']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeClusterSnapshots']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeClusterSnapshotsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeClusterSnapshots'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDescribeClusterSnapshots<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeClusterSnapshots']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeClusterSnapshots']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DescribeClusterSnapshots']['post']>[0]
          options: Parameters<(typeof client)['#Action=DescribeClusterSnapshots']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDescribeClusterSnapshotsMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionDescribeClusterSubnetGroupsQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeClusterSubnetGroups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DescribeClusterSubnetGroups',
    '/#Action=DescribeClusterSubnetGroups',
    keyArgs,
  ] as const
}

export function getActionDescribeClusterSubnetGroupsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeClusterSubnetGroups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeClusterSubnetGroups']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribeClusterSubnetGroups']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeClusterSubnetGroups']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribeClusterSubnetGroupsQueryKey>
  >({
    queryKey: getActionDescribeClusterSubnetGroupsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribeClusterSubnetGroups'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDescribeClusterSubnetGroups<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeClusterSubnetGroups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeClusterSubnetGroups']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeClusterSubnetGroups']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeClusterSubnetGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeClusterSubnetGroups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionDescribeClusterSubnetGroupsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionDescribeClusterSubnetGroups<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeClusterSubnetGroups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeClusterSubnetGroups']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeClusterSubnetGroups']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeClusterSubnetGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeClusterSubnetGroups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionDescribeClusterSubnetGroupsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionDescribeClusterSubnetGroupsMutationKey() {
  return [
    '#Action=DescribeClusterSubnetGroups',
    '/#Action=DescribeClusterSubnetGroups',
    'POST',
  ] as const
}

export function getPostActionDescribeClusterSubnetGroupsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeClusterSubnetGroups']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeClusterSubnetGroups']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeClusterSubnetGroups']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeClusterSubnetGroups']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeClusterSubnetGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeClusterSubnetGroups'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDescribeClusterSubnetGroups<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeClusterSubnetGroups']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeClusterSubnetGroups']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DescribeClusterSubnetGroups']['post']>[0]
          options: Parameters<(typeof client)['#Action=DescribeClusterSubnetGroups']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDescribeClusterSubnetGroupsMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionDescribeClusterTracksQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeClusterTracks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DescribeClusterTracks', '/#Action=DescribeClusterTracks', keyArgs] as const
}

export function getActionDescribeClusterTracksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeClusterTracks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeClusterTracks']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribeClusterTracks']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeClusterTracks']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribeClusterTracksQueryKey>
  >({
    queryKey: getActionDescribeClusterTracksQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribeClusterTracks'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDescribeClusterTracks<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeClusterTracks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeClusterTracks']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeClusterTracks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeClusterTracksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeClusterTracks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionDescribeClusterTracksQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionDescribeClusterTracks<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeClusterTracks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeClusterTracks']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeClusterTracks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeClusterTracksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeClusterTracks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionDescribeClusterTracksQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionDescribeClusterTracksMutationKey() {
  return ['#Action=DescribeClusterTracks', '/#Action=DescribeClusterTracks', 'POST'] as const
}

export function getPostActionDescribeClusterTracksMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeClusterTracks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeClusterTracks']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeClusterTracks']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeClusterTracks']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeClusterTracksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeClusterTracks'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDescribeClusterTracks<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeClusterTracks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeClusterTracks']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DescribeClusterTracks']['post']>[0]
          options: Parameters<(typeof client)['#Action=DescribeClusterTracks']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDescribeClusterTracksMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionDescribeClusterVersionsQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeClusterVersions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DescribeClusterVersions', '/#Action=DescribeClusterVersions', keyArgs] as const
}

export function getActionDescribeClusterVersionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeClusterVersions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeClusterVersions']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribeClusterVersions']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeClusterVersions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribeClusterVersionsQueryKey>
  >({
    queryKey: getActionDescribeClusterVersionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribeClusterVersions'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDescribeClusterVersions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeClusterVersions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeClusterVersions']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeClusterVersions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeClusterVersionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeClusterVersions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionDescribeClusterVersionsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionDescribeClusterVersions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeClusterVersions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeClusterVersions']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeClusterVersions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeClusterVersionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeClusterVersions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionDescribeClusterVersionsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionDescribeClusterVersionsMutationKey() {
  return ['#Action=DescribeClusterVersions', '/#Action=DescribeClusterVersions', 'POST'] as const
}

export function getPostActionDescribeClusterVersionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeClusterVersions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeClusterVersions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeClusterVersions']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeClusterVersions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeClusterVersionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeClusterVersions'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDescribeClusterVersions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeClusterVersions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeClusterVersions']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DescribeClusterVersions']['post']>[0]
          options: Parameters<(typeof client)['#Action=DescribeClusterVersions']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDescribeClusterVersionsMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionDescribeClustersQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeClusters']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DescribeClusters', '/#Action=DescribeClusters', keyArgs] as const
}

export function getActionDescribeClustersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeClusters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeClusters']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribeClusters']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeClusters']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribeClustersQueryKey>
  >({
    queryKey: getActionDescribeClustersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribeClusters'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDescribeClusters<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeClusters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeClusters']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeClusters']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeClustersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeClusters']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionDescribeClustersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionDescribeClusters<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeClusters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeClusters']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeClusters']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeClustersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeClusters']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionDescribeClustersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionDescribeClustersMutationKey() {
  return ['#Action=DescribeClusters', '/#Action=DescribeClusters', 'POST'] as const
}

export function getPostActionDescribeClustersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeClusters']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeClusters']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeClusters']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeClusters']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeClustersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeClusters'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDescribeClusters<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeClusters']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeClusters']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DescribeClusters']['post']>[0]
          options: Parameters<(typeof client)['#Action=DescribeClusters']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDescribeClustersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionDescribeDataSharesQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeDataShares']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DescribeDataShares', '/#Action=DescribeDataShares', keyArgs] as const
}

export function getActionDescribeDataSharesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeDataShares']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeDataShares']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribeDataShares']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeDataShares']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribeDataSharesQueryKey>
  >({
    queryKey: getActionDescribeDataSharesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribeDataShares'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDescribeDataShares<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeDataShares']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeDataShares']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeDataShares']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeDataSharesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeDataShares']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionDescribeDataSharesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionDescribeDataShares<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeDataShares']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeDataShares']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeDataShares']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeDataSharesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeDataShares']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionDescribeDataSharesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionDescribeDataSharesMutationKey() {
  return ['#Action=DescribeDataShares', '/#Action=DescribeDataShares', 'POST'] as const
}

export function getPostActionDescribeDataSharesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeDataShares']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeDataShares']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeDataShares']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeDataShares']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeDataSharesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeDataShares'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDescribeDataShares<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeDataShares']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeDataShares']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DescribeDataShares']['post']>[0]
          options: Parameters<(typeof client)['#Action=DescribeDataShares']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDescribeDataSharesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionDescribeDataSharesForConsumerQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeDataSharesForConsumer']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DescribeDataSharesForConsumer',
    '/#Action=DescribeDataSharesForConsumer',
    keyArgs,
  ] as const
}

export function getActionDescribeDataSharesForConsumerQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeDataSharesForConsumer']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeDataSharesForConsumer']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribeDataSharesForConsumer']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeDataSharesForConsumer']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribeDataSharesForConsumerQueryKey>
  >({
    queryKey: getActionDescribeDataSharesForConsumerQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribeDataSharesForConsumer'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDescribeDataSharesForConsumer<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeDataSharesForConsumer']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeDataSharesForConsumer']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeDataSharesForConsumer']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeDataSharesForConsumerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeDataSharesForConsumer']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionDescribeDataSharesForConsumerQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionDescribeDataSharesForConsumer<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeDataSharesForConsumer']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeDataSharesForConsumer']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeDataSharesForConsumer']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeDataSharesForConsumerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeDataSharesForConsumer']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionDescribeDataSharesForConsumerQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionDescribeDataSharesForConsumerMutationKey() {
  return [
    '#Action=DescribeDataSharesForConsumer',
    '/#Action=DescribeDataSharesForConsumer',
    'POST',
  ] as const
}

export function getPostActionDescribeDataSharesForConsumerMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeDataSharesForConsumer']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeDataSharesForConsumer']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeDataSharesForConsumer']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeDataSharesForConsumer']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeDataSharesForConsumerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeDataSharesForConsumer'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDescribeDataSharesForConsumer<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeDataSharesForConsumer']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeDataSharesForConsumer']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DescribeDataSharesForConsumer']['post']>[0]
          options: Parameters<(typeof client)['#Action=DescribeDataSharesForConsumer']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDescribeDataSharesForConsumerMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionDescribeDataSharesForProducerQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeDataSharesForProducer']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DescribeDataSharesForProducer',
    '/#Action=DescribeDataSharesForProducer',
    keyArgs,
  ] as const
}

export function getActionDescribeDataSharesForProducerQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeDataSharesForProducer']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeDataSharesForProducer']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribeDataSharesForProducer']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeDataSharesForProducer']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribeDataSharesForProducerQueryKey>
  >({
    queryKey: getActionDescribeDataSharesForProducerQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribeDataSharesForProducer'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDescribeDataSharesForProducer<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeDataSharesForProducer']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeDataSharesForProducer']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeDataSharesForProducer']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeDataSharesForProducerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeDataSharesForProducer']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionDescribeDataSharesForProducerQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionDescribeDataSharesForProducer<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeDataSharesForProducer']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeDataSharesForProducer']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeDataSharesForProducer']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeDataSharesForProducerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeDataSharesForProducer']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionDescribeDataSharesForProducerQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionDescribeDataSharesForProducerMutationKey() {
  return [
    '#Action=DescribeDataSharesForProducer',
    '/#Action=DescribeDataSharesForProducer',
    'POST',
  ] as const
}

export function getPostActionDescribeDataSharesForProducerMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeDataSharesForProducer']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeDataSharesForProducer']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeDataSharesForProducer']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeDataSharesForProducer']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeDataSharesForProducerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeDataSharesForProducer'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDescribeDataSharesForProducer<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeDataSharesForProducer']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeDataSharesForProducer']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DescribeDataSharesForProducer']['post']>[0]
          options: Parameters<(typeof client)['#Action=DescribeDataSharesForProducer']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDescribeDataSharesForProducerMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionDescribeDefaultClusterParametersQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeDefaultClusterParameters']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DescribeDefaultClusterParameters',
    '/#Action=DescribeDefaultClusterParameters',
    keyArgs,
  ] as const
}

export function getActionDescribeDefaultClusterParametersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeDefaultClusterParameters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DescribeDefaultClusterParameters']['get']>
    >['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribeDefaultClusterParameters']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeDefaultClusterParameters']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribeDefaultClusterParametersQueryKey>
  >({
    queryKey: getActionDescribeDefaultClusterParametersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribeDefaultClusterParameters'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDescribeDefaultClusterParameters<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeDefaultClusterParameters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DescribeDefaultClusterParameters']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeDefaultClusterParameters']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeDefaultClusterParametersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeDefaultClusterParameters']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionDescribeDefaultClusterParametersQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionDescribeDefaultClusterParameters<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeDefaultClusterParameters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DescribeDefaultClusterParameters']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeDefaultClusterParameters']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeDefaultClusterParametersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeDefaultClusterParameters']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionDescribeDefaultClusterParametersQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionDescribeDefaultClusterParametersMutationKey() {
  return [
    '#Action=DescribeDefaultClusterParameters',
    '/#Action=DescribeDefaultClusterParameters',
    'POST',
  ] as const
}

export function getPostActionDescribeDefaultClusterParametersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DescribeDefaultClusterParameters']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeDefaultClusterParameters']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeDefaultClusterParameters']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeDefaultClusterParameters']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeDefaultClusterParametersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeDefaultClusterParameters'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDescribeDefaultClusterParameters<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DescribeDefaultClusterParameters']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeDefaultClusterParameters']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DescribeDefaultClusterParameters']['post']>[0]
          options: Parameters<
            (typeof client)['#Action=DescribeDefaultClusterParameters']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDescribeDefaultClusterParametersMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionDescribeEndpointAccessQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeEndpointAccess']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DescribeEndpointAccess', '/#Action=DescribeEndpointAccess', keyArgs] as const
}

export function getActionDescribeEndpointAccessQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeEndpointAccess']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeEndpointAccess']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribeEndpointAccess']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeEndpointAccess']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribeEndpointAccessQueryKey>
  >({
    queryKey: getActionDescribeEndpointAccessQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribeEndpointAccess'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDescribeEndpointAccess<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeEndpointAccess']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeEndpointAccess']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeEndpointAccess']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeEndpointAccessQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeEndpointAccess']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionDescribeEndpointAccessQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionDescribeEndpointAccess<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeEndpointAccess']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeEndpointAccess']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeEndpointAccess']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeEndpointAccessQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeEndpointAccess']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionDescribeEndpointAccessQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionDescribeEndpointAccessMutationKey() {
  return ['#Action=DescribeEndpointAccess', '/#Action=DescribeEndpointAccess', 'POST'] as const
}

export function getPostActionDescribeEndpointAccessMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeEndpointAccess']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeEndpointAccess']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeEndpointAccess']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeEndpointAccess']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeEndpointAccessMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeEndpointAccess'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDescribeEndpointAccess<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeEndpointAccess']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeEndpointAccess']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DescribeEndpointAccess']['post']>[0]
          options: Parameters<(typeof client)['#Action=DescribeEndpointAccess']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDescribeEndpointAccessMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionDescribeEndpointAuthorizationQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeEndpointAuthorization']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DescribeEndpointAuthorization',
    '/#Action=DescribeEndpointAuthorization',
    keyArgs,
  ] as const
}

export function getActionDescribeEndpointAuthorizationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeEndpointAuthorization']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeEndpointAuthorization']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribeEndpointAuthorization']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeEndpointAuthorization']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribeEndpointAuthorizationQueryKey>
  >({
    queryKey: getActionDescribeEndpointAuthorizationQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribeEndpointAuthorization'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDescribeEndpointAuthorization<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeEndpointAuthorization']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeEndpointAuthorization']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeEndpointAuthorization']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeEndpointAuthorizationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeEndpointAuthorization']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionDescribeEndpointAuthorizationQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionDescribeEndpointAuthorization<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeEndpointAuthorization']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeEndpointAuthorization']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeEndpointAuthorization']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeEndpointAuthorizationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeEndpointAuthorization']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionDescribeEndpointAuthorizationQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionDescribeEndpointAuthorizationMutationKey() {
  return [
    '#Action=DescribeEndpointAuthorization',
    '/#Action=DescribeEndpointAuthorization',
    'POST',
  ] as const
}

export function getPostActionDescribeEndpointAuthorizationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeEndpointAuthorization']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeEndpointAuthorization']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeEndpointAuthorization']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeEndpointAuthorization']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeEndpointAuthorizationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeEndpointAuthorization'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDescribeEndpointAuthorization<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeEndpointAuthorization']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeEndpointAuthorization']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DescribeEndpointAuthorization']['post']>[0]
          options: Parameters<(typeof client)['#Action=DescribeEndpointAuthorization']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDescribeEndpointAuthorizationMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionDescribeEventCategoriesQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeEventCategories']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DescribeEventCategories', '/#Action=DescribeEventCategories', keyArgs] as const
}

export function getActionDescribeEventCategoriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeEventCategories']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeEventCategories']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribeEventCategories']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeEventCategories']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribeEventCategoriesQueryKey>
  >({
    queryKey: getActionDescribeEventCategoriesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribeEventCategories'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDescribeEventCategories<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeEventCategories']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeEventCategories']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeEventCategories']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeEventCategoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeEventCategories']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionDescribeEventCategoriesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionDescribeEventCategories<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeEventCategories']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeEventCategories']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeEventCategories']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeEventCategoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeEventCategories']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionDescribeEventCategoriesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionDescribeEventCategoriesMutationKey() {
  return ['#Action=DescribeEventCategories', '/#Action=DescribeEventCategories', 'POST'] as const
}

export function getPostActionDescribeEventCategoriesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeEventCategories']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeEventCategories']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeEventCategories']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeEventCategories']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeEventCategoriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeEventCategories'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDescribeEventCategories<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeEventCategories']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeEventCategories']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DescribeEventCategories']['post']>[0]
          options: Parameters<(typeof client)['#Action=DescribeEventCategories']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDescribeEventCategoriesMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionDescribeEventSubscriptionsQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeEventSubscriptions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DescribeEventSubscriptions',
    '/#Action=DescribeEventSubscriptions',
    keyArgs,
  ] as const
}

export function getActionDescribeEventSubscriptionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeEventSubscriptions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeEventSubscriptions']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribeEventSubscriptions']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeEventSubscriptions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribeEventSubscriptionsQueryKey>
  >({
    queryKey: getActionDescribeEventSubscriptionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribeEventSubscriptions'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDescribeEventSubscriptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeEventSubscriptions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeEventSubscriptions']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeEventSubscriptions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeEventSubscriptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeEventSubscriptions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionDescribeEventSubscriptionsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionDescribeEventSubscriptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeEventSubscriptions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeEventSubscriptions']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeEventSubscriptions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeEventSubscriptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeEventSubscriptions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionDescribeEventSubscriptionsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionDescribeEventSubscriptionsMutationKey() {
  return [
    '#Action=DescribeEventSubscriptions',
    '/#Action=DescribeEventSubscriptions',
    'POST',
  ] as const
}

export function getPostActionDescribeEventSubscriptionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeEventSubscriptions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeEventSubscriptions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeEventSubscriptions']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeEventSubscriptions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeEventSubscriptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeEventSubscriptions'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDescribeEventSubscriptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeEventSubscriptions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeEventSubscriptions']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DescribeEventSubscriptions']['post']>[0]
          options: Parameters<(typeof client)['#Action=DescribeEventSubscriptions']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDescribeEventSubscriptionsMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionDescribeEventsQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeEvents']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DescribeEvents', '/#Action=DescribeEvents', keyArgs] as const
}

export function getActionDescribeEventsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeEvents']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeEvents']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribeEvents']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeEvents']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribeEventsQueryKey>
  >({
    queryKey: getActionDescribeEventsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribeEvents'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDescribeEvents<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeEvents']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeEvents']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeEvents']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeEvents']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionDescribeEventsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionDescribeEvents<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeEvents']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeEvents']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeEvents']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeEvents']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionDescribeEventsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionDescribeEventsMutationKey() {
  return ['#Action=DescribeEvents', '/#Action=DescribeEvents', 'POST'] as const
}

export function getPostActionDescribeEventsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeEvents']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeEvents']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeEvents']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeEvents']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeEventsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeEvents'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDescribeEvents<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeEvents']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeEvents']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DescribeEvents']['post']>[0]
          options: Parameters<(typeof client)['#Action=DescribeEvents']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDescribeEventsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionDescribeHsmClientCertificatesQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeHsmClientCertificates']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DescribeHsmClientCertificates',
    '/#Action=DescribeHsmClientCertificates',
    keyArgs,
  ] as const
}

export function getActionDescribeHsmClientCertificatesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeHsmClientCertificates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeHsmClientCertificates']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribeHsmClientCertificates']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeHsmClientCertificates']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribeHsmClientCertificatesQueryKey>
  >({
    queryKey: getActionDescribeHsmClientCertificatesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribeHsmClientCertificates'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDescribeHsmClientCertificates<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeHsmClientCertificates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeHsmClientCertificates']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeHsmClientCertificates']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeHsmClientCertificatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeHsmClientCertificates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionDescribeHsmClientCertificatesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionDescribeHsmClientCertificates<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeHsmClientCertificates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeHsmClientCertificates']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeHsmClientCertificates']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeHsmClientCertificatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeHsmClientCertificates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionDescribeHsmClientCertificatesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionDescribeHsmClientCertificatesMutationKey() {
  return [
    '#Action=DescribeHsmClientCertificates',
    '/#Action=DescribeHsmClientCertificates',
    'POST',
  ] as const
}

export function getPostActionDescribeHsmClientCertificatesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeHsmClientCertificates']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeHsmClientCertificates']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeHsmClientCertificates']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeHsmClientCertificates']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeHsmClientCertificatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeHsmClientCertificates'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDescribeHsmClientCertificates<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeHsmClientCertificates']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeHsmClientCertificates']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DescribeHsmClientCertificates']['post']>[0]
          options: Parameters<(typeof client)['#Action=DescribeHsmClientCertificates']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDescribeHsmClientCertificatesMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionDescribeHsmConfigurationsQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeHsmConfigurations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DescribeHsmConfigurations',
    '/#Action=DescribeHsmConfigurations',
    keyArgs,
  ] as const
}

export function getActionDescribeHsmConfigurationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeHsmConfigurations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeHsmConfigurations']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribeHsmConfigurations']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeHsmConfigurations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribeHsmConfigurationsQueryKey>
  >({
    queryKey: getActionDescribeHsmConfigurationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribeHsmConfigurations'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDescribeHsmConfigurations<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeHsmConfigurations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeHsmConfigurations']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeHsmConfigurations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeHsmConfigurationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeHsmConfigurations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionDescribeHsmConfigurationsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionDescribeHsmConfigurations<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeHsmConfigurations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeHsmConfigurations']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeHsmConfigurations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeHsmConfigurationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeHsmConfigurations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionDescribeHsmConfigurationsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionDescribeHsmConfigurationsMutationKey() {
  return [
    '#Action=DescribeHsmConfigurations',
    '/#Action=DescribeHsmConfigurations',
    'POST',
  ] as const
}

export function getPostActionDescribeHsmConfigurationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeHsmConfigurations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeHsmConfigurations']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeHsmConfigurations']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeHsmConfigurations']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeHsmConfigurationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeHsmConfigurations'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDescribeHsmConfigurations<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeHsmConfigurations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeHsmConfigurations']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DescribeHsmConfigurations']['post']>[0]
          options: Parameters<(typeof client)['#Action=DescribeHsmConfigurations']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDescribeHsmConfigurationsMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionDescribeLoggingStatusQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeLoggingStatus']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DescribeLoggingStatus', '/#Action=DescribeLoggingStatus', keyArgs] as const
}

export function getActionDescribeLoggingStatusQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeLoggingStatus']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeLoggingStatus']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribeLoggingStatus']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeLoggingStatus']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribeLoggingStatusQueryKey>
  >({
    queryKey: getActionDescribeLoggingStatusQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribeLoggingStatus'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDescribeLoggingStatus<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeLoggingStatus']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeLoggingStatus']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeLoggingStatus']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeLoggingStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeLoggingStatus']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionDescribeLoggingStatusQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionDescribeLoggingStatus<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeLoggingStatus']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeLoggingStatus']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeLoggingStatus']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeLoggingStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeLoggingStatus']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionDescribeLoggingStatusQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionDescribeLoggingStatusMutationKey() {
  return ['#Action=DescribeLoggingStatus', '/#Action=DescribeLoggingStatus', 'POST'] as const
}

export function getPostActionDescribeLoggingStatusMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeLoggingStatus']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeLoggingStatus']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeLoggingStatus']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeLoggingStatus']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeLoggingStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeLoggingStatus'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDescribeLoggingStatus<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeLoggingStatus']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeLoggingStatus']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DescribeLoggingStatus']['post']>[0]
          options: Parameters<(typeof client)['#Action=DescribeLoggingStatus']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDescribeLoggingStatusMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionDescribeNodeConfigurationOptionsQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeNodeConfigurationOptions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DescribeNodeConfigurationOptions',
    '/#Action=DescribeNodeConfigurationOptions',
    keyArgs,
  ] as const
}

export function getActionDescribeNodeConfigurationOptionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeNodeConfigurationOptions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DescribeNodeConfigurationOptions']['get']>
    >['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribeNodeConfigurationOptions']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeNodeConfigurationOptions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribeNodeConfigurationOptionsQueryKey>
  >({
    queryKey: getActionDescribeNodeConfigurationOptionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribeNodeConfigurationOptions'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDescribeNodeConfigurationOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeNodeConfigurationOptions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DescribeNodeConfigurationOptions']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeNodeConfigurationOptions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeNodeConfigurationOptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeNodeConfigurationOptions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionDescribeNodeConfigurationOptionsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionDescribeNodeConfigurationOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeNodeConfigurationOptions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DescribeNodeConfigurationOptions']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeNodeConfigurationOptions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeNodeConfigurationOptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeNodeConfigurationOptions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionDescribeNodeConfigurationOptionsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionDescribeNodeConfigurationOptionsMutationKey() {
  return [
    '#Action=DescribeNodeConfigurationOptions',
    '/#Action=DescribeNodeConfigurationOptions',
    'POST',
  ] as const
}

export function getPostActionDescribeNodeConfigurationOptionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DescribeNodeConfigurationOptions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeNodeConfigurationOptions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeNodeConfigurationOptions']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeNodeConfigurationOptions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeNodeConfigurationOptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeNodeConfigurationOptions'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDescribeNodeConfigurationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DescribeNodeConfigurationOptions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeNodeConfigurationOptions']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DescribeNodeConfigurationOptions']['post']>[0]
          options: Parameters<
            (typeof client)['#Action=DescribeNodeConfigurationOptions']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDescribeNodeConfigurationOptionsMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionDescribeOrderableClusterOptionsQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeOrderableClusterOptions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DescribeOrderableClusterOptions',
    '/#Action=DescribeOrderableClusterOptions',
    keyArgs,
  ] as const
}

export function getActionDescribeOrderableClusterOptionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeOrderableClusterOptions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeOrderableClusterOptions']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribeOrderableClusterOptions']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeOrderableClusterOptions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribeOrderableClusterOptionsQueryKey>
  >({
    queryKey: getActionDescribeOrderableClusterOptionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribeOrderableClusterOptions'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDescribeOrderableClusterOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeOrderableClusterOptions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeOrderableClusterOptions']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeOrderableClusterOptions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeOrderableClusterOptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeOrderableClusterOptions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionDescribeOrderableClusterOptionsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionDescribeOrderableClusterOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeOrderableClusterOptions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeOrderableClusterOptions']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeOrderableClusterOptions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeOrderableClusterOptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeOrderableClusterOptions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionDescribeOrderableClusterOptionsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionDescribeOrderableClusterOptionsMutationKey() {
  return [
    '#Action=DescribeOrderableClusterOptions',
    '/#Action=DescribeOrderableClusterOptions',
    'POST',
  ] as const
}

export function getPostActionDescribeOrderableClusterOptionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DescribeOrderableClusterOptions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeOrderableClusterOptions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeOrderableClusterOptions']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeOrderableClusterOptions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeOrderableClusterOptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeOrderableClusterOptions'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDescribeOrderableClusterOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DescribeOrderableClusterOptions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeOrderableClusterOptions']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DescribeOrderableClusterOptions']['post']>[0]
          options: Parameters<(typeof client)['#Action=DescribeOrderableClusterOptions']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDescribeOrderableClusterOptionsMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionDescribePartnersQueryKey(
  options: Parameters<(typeof client)['#Action=DescribePartners']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DescribePartners', '/#Action=DescribePartners', keyArgs] as const
}

export function getActionDescribePartnersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribePartners']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribePartners']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribePartners']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribePartners']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribePartnersQueryKey>
  >({
    queryKey: getActionDescribePartnersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribePartners'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDescribePartners<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribePartners']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribePartners']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribePartners']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribePartnersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribePartners']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionDescribePartnersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionDescribePartners<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribePartners']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribePartners']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribePartners']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribePartnersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribePartners']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionDescribePartnersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionDescribePartnersMutationKey() {
  return ['#Action=DescribePartners', '/#Action=DescribePartners', 'POST'] as const
}

export function getPostActionDescribePartnersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribePartners']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribePartners']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribePartners']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribePartners']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribePartnersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribePartners'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDescribePartners<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribePartners']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribePartners']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DescribePartners']['post']>[0]
          options: Parameters<(typeof client)['#Action=DescribePartners']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDescribePartnersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionDescribeReservedNodeExchangeStatusQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeReservedNodeExchangeStatus']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DescribeReservedNodeExchangeStatus',
    '/#Action=DescribeReservedNodeExchangeStatus',
    keyArgs,
  ] as const
}

export function getActionDescribeReservedNodeExchangeStatusQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeReservedNodeExchangeStatus']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DescribeReservedNodeExchangeStatus']['get']>
    >['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribeReservedNodeExchangeStatus']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeReservedNodeExchangeStatus']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribeReservedNodeExchangeStatusQueryKey>
  >({
    queryKey: getActionDescribeReservedNodeExchangeStatusQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribeReservedNodeExchangeStatus'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDescribeReservedNodeExchangeStatus<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeReservedNodeExchangeStatus']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DescribeReservedNodeExchangeStatus']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeReservedNodeExchangeStatus']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeReservedNodeExchangeStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeReservedNodeExchangeStatus']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionDescribeReservedNodeExchangeStatusQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionDescribeReservedNodeExchangeStatus<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeReservedNodeExchangeStatus']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DescribeReservedNodeExchangeStatus']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeReservedNodeExchangeStatus']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeReservedNodeExchangeStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeReservedNodeExchangeStatus']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionDescribeReservedNodeExchangeStatusQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionDescribeReservedNodeExchangeStatusMutationKey() {
  return [
    '#Action=DescribeReservedNodeExchangeStatus',
    '/#Action=DescribeReservedNodeExchangeStatus',
    'POST',
  ] as const
}

export function getPostActionDescribeReservedNodeExchangeStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DescribeReservedNodeExchangeStatus']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeReservedNodeExchangeStatus']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeReservedNodeExchangeStatus']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeReservedNodeExchangeStatus']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeReservedNodeExchangeStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeReservedNodeExchangeStatus'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDescribeReservedNodeExchangeStatus<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DescribeReservedNodeExchangeStatus']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['#Action=DescribeReservedNodeExchangeStatus']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DescribeReservedNodeExchangeStatus']['post']>[0]
          options: Parameters<
            (typeof client)['#Action=DescribeReservedNodeExchangeStatus']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDescribeReservedNodeExchangeStatusMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionDescribeReservedNodeOfferingsQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeReservedNodeOfferings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DescribeReservedNodeOfferings',
    '/#Action=DescribeReservedNodeOfferings',
    keyArgs,
  ] as const
}

export function getActionDescribeReservedNodeOfferingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeReservedNodeOfferings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeReservedNodeOfferings']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribeReservedNodeOfferings']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeReservedNodeOfferings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribeReservedNodeOfferingsQueryKey>
  >({
    queryKey: getActionDescribeReservedNodeOfferingsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribeReservedNodeOfferings'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDescribeReservedNodeOfferings<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeReservedNodeOfferings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeReservedNodeOfferings']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeReservedNodeOfferings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeReservedNodeOfferingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeReservedNodeOfferings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionDescribeReservedNodeOfferingsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionDescribeReservedNodeOfferings<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeReservedNodeOfferings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeReservedNodeOfferings']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeReservedNodeOfferings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeReservedNodeOfferingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeReservedNodeOfferings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionDescribeReservedNodeOfferingsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionDescribeReservedNodeOfferingsMutationKey() {
  return [
    '#Action=DescribeReservedNodeOfferings',
    '/#Action=DescribeReservedNodeOfferings',
    'POST',
  ] as const
}

export function getPostActionDescribeReservedNodeOfferingsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeReservedNodeOfferings']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeReservedNodeOfferings']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeReservedNodeOfferings']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeReservedNodeOfferings']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeReservedNodeOfferingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeReservedNodeOfferings'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDescribeReservedNodeOfferings<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeReservedNodeOfferings']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeReservedNodeOfferings']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DescribeReservedNodeOfferings']['post']>[0]
          options: Parameters<(typeof client)['#Action=DescribeReservedNodeOfferings']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDescribeReservedNodeOfferingsMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionDescribeReservedNodesQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeReservedNodes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DescribeReservedNodes', '/#Action=DescribeReservedNodes', keyArgs] as const
}

export function getActionDescribeReservedNodesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeReservedNodes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeReservedNodes']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribeReservedNodes']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeReservedNodes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribeReservedNodesQueryKey>
  >({
    queryKey: getActionDescribeReservedNodesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribeReservedNodes'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDescribeReservedNodes<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeReservedNodes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeReservedNodes']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeReservedNodes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeReservedNodesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeReservedNodes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionDescribeReservedNodesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionDescribeReservedNodes<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeReservedNodes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeReservedNodes']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeReservedNodes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeReservedNodesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeReservedNodes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionDescribeReservedNodesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionDescribeReservedNodesMutationKey() {
  return ['#Action=DescribeReservedNodes', '/#Action=DescribeReservedNodes', 'POST'] as const
}

export function getPostActionDescribeReservedNodesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeReservedNodes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeReservedNodes']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeReservedNodes']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeReservedNodes']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeReservedNodesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeReservedNodes'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDescribeReservedNodes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeReservedNodes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeReservedNodes']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DescribeReservedNodes']['post']>[0]
          options: Parameters<(typeof client)['#Action=DescribeReservedNodes']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDescribeReservedNodesMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionDescribeResizeQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeResize']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DescribeResize', '/#Action=DescribeResize', keyArgs] as const
}

export function getActionDescribeResizeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeResize']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeResize']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribeResize']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeResize']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribeResizeQueryKey>
  >({
    queryKey: getActionDescribeResizeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribeResize'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDescribeResize<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeResize']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeResize']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeResize']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeResizeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeResize']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionDescribeResizeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionDescribeResize<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeResize']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeResize']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeResize']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeResizeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeResize']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionDescribeResizeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionDescribeResizeMutationKey() {
  return ['#Action=DescribeResize', '/#Action=DescribeResize', 'POST'] as const
}

export function getPostActionDescribeResizeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeResize']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeResize']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeResize']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeResize']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeResizeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeResize'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDescribeResize<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeResize']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeResize']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DescribeResize']['post']>[0]
          options: Parameters<(typeof client)['#Action=DescribeResize']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDescribeResizeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionDescribeScheduledActionsQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeScheduledActions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DescribeScheduledActions', '/#Action=DescribeScheduledActions', keyArgs] as const
}

export function getActionDescribeScheduledActionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeScheduledActions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeScheduledActions']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribeScheduledActions']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeScheduledActions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribeScheduledActionsQueryKey>
  >({
    queryKey: getActionDescribeScheduledActionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribeScheduledActions'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDescribeScheduledActions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeScheduledActions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeScheduledActions']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeScheduledActions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeScheduledActionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeScheduledActions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionDescribeScheduledActionsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionDescribeScheduledActions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeScheduledActions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeScheduledActions']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeScheduledActions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeScheduledActionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeScheduledActions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionDescribeScheduledActionsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionDescribeScheduledActionsMutationKey() {
  return ['#Action=DescribeScheduledActions', '/#Action=DescribeScheduledActions', 'POST'] as const
}

export function getPostActionDescribeScheduledActionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeScheduledActions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeScheduledActions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeScheduledActions']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeScheduledActions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeScheduledActionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeScheduledActions'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDescribeScheduledActions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeScheduledActions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeScheduledActions']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DescribeScheduledActions']['post']>[0]
          options: Parameters<(typeof client)['#Action=DescribeScheduledActions']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDescribeScheduledActionsMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionDescribeSnapshotCopyGrantsQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeSnapshotCopyGrants']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DescribeSnapshotCopyGrants',
    '/#Action=DescribeSnapshotCopyGrants',
    keyArgs,
  ] as const
}

export function getActionDescribeSnapshotCopyGrantsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeSnapshotCopyGrants']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeSnapshotCopyGrants']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribeSnapshotCopyGrants']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeSnapshotCopyGrants']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribeSnapshotCopyGrantsQueryKey>
  >({
    queryKey: getActionDescribeSnapshotCopyGrantsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribeSnapshotCopyGrants'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDescribeSnapshotCopyGrants<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeSnapshotCopyGrants']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeSnapshotCopyGrants']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeSnapshotCopyGrants']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeSnapshotCopyGrantsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeSnapshotCopyGrants']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionDescribeSnapshotCopyGrantsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionDescribeSnapshotCopyGrants<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeSnapshotCopyGrants']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeSnapshotCopyGrants']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeSnapshotCopyGrants']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeSnapshotCopyGrantsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeSnapshotCopyGrants']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionDescribeSnapshotCopyGrantsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionDescribeSnapshotCopyGrantsMutationKey() {
  return [
    '#Action=DescribeSnapshotCopyGrants',
    '/#Action=DescribeSnapshotCopyGrants',
    'POST',
  ] as const
}

export function getPostActionDescribeSnapshotCopyGrantsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeSnapshotCopyGrants']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeSnapshotCopyGrants']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeSnapshotCopyGrants']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeSnapshotCopyGrants']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeSnapshotCopyGrantsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeSnapshotCopyGrants'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDescribeSnapshotCopyGrants<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeSnapshotCopyGrants']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeSnapshotCopyGrants']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DescribeSnapshotCopyGrants']['post']>[0]
          options: Parameters<(typeof client)['#Action=DescribeSnapshotCopyGrants']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDescribeSnapshotCopyGrantsMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionDescribeSnapshotSchedulesQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeSnapshotSchedules']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DescribeSnapshotSchedules',
    '/#Action=DescribeSnapshotSchedules',
    keyArgs,
  ] as const
}

export function getActionDescribeSnapshotSchedulesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeSnapshotSchedules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeSnapshotSchedules']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribeSnapshotSchedules']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeSnapshotSchedules']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribeSnapshotSchedulesQueryKey>
  >({
    queryKey: getActionDescribeSnapshotSchedulesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribeSnapshotSchedules'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDescribeSnapshotSchedules<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeSnapshotSchedules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeSnapshotSchedules']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeSnapshotSchedules']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeSnapshotSchedulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeSnapshotSchedules']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionDescribeSnapshotSchedulesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionDescribeSnapshotSchedules<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeSnapshotSchedules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeSnapshotSchedules']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeSnapshotSchedules']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeSnapshotSchedulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeSnapshotSchedules']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionDescribeSnapshotSchedulesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionDescribeSnapshotSchedulesMutationKey() {
  return [
    '#Action=DescribeSnapshotSchedules',
    '/#Action=DescribeSnapshotSchedules',
    'POST',
  ] as const
}

export function getPostActionDescribeSnapshotSchedulesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeSnapshotSchedules']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeSnapshotSchedules']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeSnapshotSchedules']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeSnapshotSchedules']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeSnapshotSchedulesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeSnapshotSchedules'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDescribeSnapshotSchedules<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeSnapshotSchedules']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeSnapshotSchedules']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DescribeSnapshotSchedules']['post']>[0]
          options: Parameters<(typeof client)['#Action=DescribeSnapshotSchedules']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDescribeSnapshotSchedulesMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionDescribeStorageQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeStorage']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DescribeStorage', '/#Action=DescribeStorage', keyArgs] as const
}

export function getActionDescribeStorageQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeStorage']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeStorage']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribeStorage']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeStorage']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribeStorageQueryKey>
  >({
    queryKey: getActionDescribeStorageQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribeStorage'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDescribeStorage<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeStorage']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeStorage']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeStorage']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeStorageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeStorage']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionDescribeStorageQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionDescribeStorage<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeStorage']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeStorage']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeStorage']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeStorageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeStorage']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionDescribeStorageQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionDescribeStorageMutationKey() {
  return ['#Action=DescribeStorage', '/#Action=DescribeStorage', 'POST'] as const
}

export function getPostActionDescribeStorageMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeStorage']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeStorage']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['#Action=DescribeStorage']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeStorage']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeStorageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeStorage'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDescribeStorage<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeStorage']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeStorage']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client)['#Action=DescribeStorage']['post']>[0]
          options: Parameters<(typeof client)['#Action=DescribeStorage']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDescribeStorageMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionDescribeTableRestoreStatusQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeTableRestoreStatus']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DescribeTableRestoreStatus',
    '/#Action=DescribeTableRestoreStatus',
    keyArgs,
  ] as const
}

export function getActionDescribeTableRestoreStatusQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeTableRestoreStatus']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeTableRestoreStatus']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribeTableRestoreStatus']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeTableRestoreStatus']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribeTableRestoreStatusQueryKey>
  >({
    queryKey: getActionDescribeTableRestoreStatusQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribeTableRestoreStatus'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDescribeTableRestoreStatus<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeTableRestoreStatus']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeTableRestoreStatus']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeTableRestoreStatus']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeTableRestoreStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeTableRestoreStatus']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionDescribeTableRestoreStatusQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionDescribeTableRestoreStatus<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeTableRestoreStatus']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeTableRestoreStatus']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeTableRestoreStatus']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeTableRestoreStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeTableRestoreStatus']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionDescribeTableRestoreStatusQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionDescribeTableRestoreStatusMutationKey() {
  return [
    '#Action=DescribeTableRestoreStatus',
    '/#Action=DescribeTableRestoreStatus',
    'POST',
  ] as const
}

export function getPostActionDescribeTableRestoreStatusMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeTableRestoreStatus']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeTableRestoreStatus']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeTableRestoreStatus']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeTableRestoreStatus']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeTableRestoreStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeTableRestoreStatus'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDescribeTableRestoreStatus<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeTableRestoreStatus']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeTableRestoreStatus']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DescribeTableRestoreStatus']['post']>[0]
          options: Parameters<(typeof client)['#Action=DescribeTableRestoreStatus']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDescribeTableRestoreStatusMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionDescribeTagsQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeTags']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DescribeTags', '/#Action=DescribeTags', keyArgs] as const
}

export function getActionDescribeTagsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeTags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeTags']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribeTags']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeTags']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribeTagsQueryKey>
  >({
    queryKey: getActionDescribeTagsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribeTags'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDescribeTags<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeTags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeTags']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeTags']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeTags']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionDescribeTagsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionDescribeTags<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeTags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeTags']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeTags']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeTags']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionDescribeTagsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionDescribeTagsMutationKey() {
  return ['#Action=DescribeTags', '/#Action=DescribeTags', 'POST'] as const
}

export function getPostActionDescribeTagsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeTags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeTags']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeTags']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeTags']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeTags'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDescribeTags<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeTags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeTags']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DescribeTags']['post']>[0]
          options: Parameters<(typeof client)['#Action=DescribeTags']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDescribeTagsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionDescribeUsageLimitsQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeUsageLimits']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DescribeUsageLimits', '/#Action=DescribeUsageLimits', keyArgs] as const
}

export function getActionDescribeUsageLimitsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeUsageLimits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeUsageLimits']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribeUsageLimits']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeUsageLimits']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribeUsageLimitsQueryKey>
  >({
    queryKey: getActionDescribeUsageLimitsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribeUsageLimits'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDescribeUsageLimits<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeUsageLimits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeUsageLimits']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeUsageLimits']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeUsageLimitsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeUsageLimits']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionDescribeUsageLimitsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionDescribeUsageLimits<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeUsageLimits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeUsageLimits']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeUsageLimits']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeUsageLimitsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeUsageLimits']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionDescribeUsageLimitsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionDescribeUsageLimitsMutationKey() {
  return ['#Action=DescribeUsageLimits', '/#Action=DescribeUsageLimits', 'POST'] as const
}

export function getPostActionDescribeUsageLimitsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeUsageLimits']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeUsageLimits']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeUsageLimits']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeUsageLimits']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeUsageLimitsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeUsageLimits'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDescribeUsageLimits<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeUsageLimits']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeUsageLimits']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DescribeUsageLimits']['post']>[0]
          options: Parameters<(typeof client)['#Action=DescribeUsageLimits']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDescribeUsageLimitsMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionDisableLoggingQueryKey(
  options: Parameters<(typeof client)['#Action=DisableLogging']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DisableLogging', '/#Action=DisableLogging', keyArgs] as const
}

export function getActionDisableLoggingQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DisableLogging']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DisableLogging']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DisableLogging']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DisableLogging']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDisableLoggingQueryKey>
  >({
    queryKey: getActionDisableLoggingQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DisableLogging'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDisableLogging<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DisableLogging']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DisableLogging']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DisableLogging']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDisableLoggingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DisableLogging']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionDisableLoggingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionDisableLogging<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DisableLogging']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DisableLogging']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DisableLogging']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDisableLoggingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DisableLogging']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionDisableLoggingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionDisableLoggingMutationKey() {
  return ['#Action=DisableLogging', '/#Action=DisableLogging', 'POST'] as const
}

export function getPostActionDisableLoggingMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DisableLogging']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DisableLogging']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DisableLogging']['post']>[0]
      options: Parameters<(typeof client)['#Action=DisableLogging']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDisableLoggingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DisableLogging'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDisableLogging<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DisableLogging']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DisableLogging']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DisableLogging']['post']>[0]
          options: Parameters<(typeof client)['#Action=DisableLogging']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDisableLoggingMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionDisableSnapshotCopyQueryKey(
  options: Parameters<(typeof client)['#Action=DisableSnapshotCopy']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DisableSnapshotCopy', '/#Action=DisableSnapshotCopy', keyArgs] as const
}

export function getActionDisableSnapshotCopyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DisableSnapshotCopy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DisableSnapshotCopy']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DisableSnapshotCopy']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DisableSnapshotCopy']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDisableSnapshotCopyQueryKey>
  >({
    queryKey: getActionDisableSnapshotCopyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DisableSnapshotCopy'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDisableSnapshotCopy<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DisableSnapshotCopy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DisableSnapshotCopy']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DisableSnapshotCopy']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDisableSnapshotCopyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DisableSnapshotCopy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionDisableSnapshotCopyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionDisableSnapshotCopy<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DisableSnapshotCopy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DisableSnapshotCopy']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DisableSnapshotCopy']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDisableSnapshotCopyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DisableSnapshotCopy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionDisableSnapshotCopyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionDisableSnapshotCopyMutationKey() {
  return ['#Action=DisableSnapshotCopy', '/#Action=DisableSnapshotCopy', 'POST'] as const
}

export function getPostActionDisableSnapshotCopyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DisableSnapshotCopy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DisableSnapshotCopy']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DisableSnapshotCopy']['post']>[0]
      options: Parameters<(typeof client)['#Action=DisableSnapshotCopy']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDisableSnapshotCopyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DisableSnapshotCopy'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDisableSnapshotCopy<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DisableSnapshotCopy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DisableSnapshotCopy']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DisableSnapshotCopy']['post']>[0]
          options: Parameters<(typeof client)['#Action=DisableSnapshotCopy']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDisableSnapshotCopyMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionDisassociateDataShareConsumerQueryKey(
  options: Parameters<(typeof client)['#Action=DisassociateDataShareConsumer']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DisassociateDataShareConsumer',
    '/#Action=DisassociateDataShareConsumer',
    keyArgs,
  ] as const
}

export function getActionDisassociateDataShareConsumerQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DisassociateDataShareConsumer']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DisassociateDataShareConsumer']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DisassociateDataShareConsumer']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DisassociateDataShareConsumer']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDisassociateDataShareConsumerQueryKey>
  >({
    queryKey: getActionDisassociateDataShareConsumerQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DisassociateDataShareConsumer'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDisassociateDataShareConsumer<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DisassociateDataShareConsumer']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DisassociateDataShareConsumer']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DisassociateDataShareConsumer']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDisassociateDataShareConsumerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DisassociateDataShareConsumer']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionDisassociateDataShareConsumerQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionDisassociateDataShareConsumer<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DisassociateDataShareConsumer']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DisassociateDataShareConsumer']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DisassociateDataShareConsumer']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDisassociateDataShareConsumerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DisassociateDataShareConsumer']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionDisassociateDataShareConsumerQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionDisassociateDataShareConsumerMutationKey() {
  return [
    '#Action=DisassociateDataShareConsumer',
    '/#Action=DisassociateDataShareConsumer',
    'POST',
  ] as const
}

export function getPostActionDisassociateDataShareConsumerMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DisassociateDataShareConsumer']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DisassociateDataShareConsumer']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DisassociateDataShareConsumer']['post']>[0]
      options: Parameters<(typeof client)['#Action=DisassociateDataShareConsumer']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDisassociateDataShareConsumerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DisassociateDataShareConsumer'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDisassociateDataShareConsumer<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DisassociateDataShareConsumer']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DisassociateDataShareConsumer']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DisassociateDataShareConsumer']['post']>[0]
          options: Parameters<(typeof client)['#Action=DisassociateDataShareConsumer']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDisassociateDataShareConsumerMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionEnableLoggingQueryKey(
  options: Parameters<(typeof client)['#Action=EnableLogging']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=EnableLogging', '/#Action=EnableLogging', keyArgs] as const
}

export function getActionEnableLoggingQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=EnableLogging']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=EnableLogging']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=EnableLogging']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=EnableLogging']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionEnableLoggingQueryKey>
  >({
    queryKey: getActionEnableLoggingQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=EnableLogging'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionEnableLogging<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=EnableLogging']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=EnableLogging']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=EnableLogging']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionEnableLoggingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=EnableLogging']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionEnableLoggingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionEnableLogging<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=EnableLogging']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=EnableLogging']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=EnableLogging']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionEnableLoggingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=EnableLogging']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionEnableLoggingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionEnableLoggingMutationKey() {
  return ['#Action=EnableLogging', '/#Action=EnableLogging', 'POST'] as const
}

export function getPostActionEnableLoggingMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=EnableLogging']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=EnableLogging']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=EnableLogging']['post']>[0]
      options: Parameters<(typeof client)['#Action=EnableLogging']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionEnableLoggingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=EnableLogging'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionEnableLogging<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=EnableLogging']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=EnableLogging']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=EnableLogging']['post']>[0]
          options: Parameters<(typeof client)['#Action=EnableLogging']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionEnableLoggingMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionEnableSnapshotCopyQueryKey(
  options: Parameters<(typeof client)['#Action=EnableSnapshotCopy']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=EnableSnapshotCopy', '/#Action=EnableSnapshotCopy', keyArgs] as const
}

export function getActionEnableSnapshotCopyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=EnableSnapshotCopy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=EnableSnapshotCopy']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=EnableSnapshotCopy']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=EnableSnapshotCopy']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionEnableSnapshotCopyQueryKey>
  >({
    queryKey: getActionEnableSnapshotCopyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=EnableSnapshotCopy'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionEnableSnapshotCopy<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=EnableSnapshotCopy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=EnableSnapshotCopy']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=EnableSnapshotCopy']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionEnableSnapshotCopyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=EnableSnapshotCopy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionEnableSnapshotCopyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionEnableSnapshotCopy<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=EnableSnapshotCopy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=EnableSnapshotCopy']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=EnableSnapshotCopy']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionEnableSnapshotCopyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=EnableSnapshotCopy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionEnableSnapshotCopyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionEnableSnapshotCopyMutationKey() {
  return ['#Action=EnableSnapshotCopy', '/#Action=EnableSnapshotCopy', 'POST'] as const
}

export function getPostActionEnableSnapshotCopyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=EnableSnapshotCopy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=EnableSnapshotCopy']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=EnableSnapshotCopy']['post']>[0]
      options: Parameters<(typeof client)['#Action=EnableSnapshotCopy']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionEnableSnapshotCopyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=EnableSnapshotCopy'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionEnableSnapshotCopy<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=EnableSnapshotCopy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=EnableSnapshotCopy']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=EnableSnapshotCopy']['post']>[0]
          options: Parameters<(typeof client)['#Action=EnableSnapshotCopy']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionEnableSnapshotCopyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionGetClusterCredentialsQueryKey(
  options: Parameters<(typeof client)['#Action=GetClusterCredentials']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=GetClusterCredentials', '/#Action=GetClusterCredentials', keyArgs] as const
}

export function getActionGetClusterCredentialsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetClusterCredentials']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetClusterCredentials']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=GetClusterCredentials']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetClusterCredentials']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionGetClusterCredentialsQueryKey>
  >({
    queryKey: getActionGetClusterCredentialsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=GetClusterCredentials'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionGetClusterCredentials<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetClusterCredentials']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetClusterCredentials']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetClusterCredentials']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionGetClusterCredentialsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetClusterCredentials']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionGetClusterCredentialsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionGetClusterCredentials<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetClusterCredentials']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetClusterCredentials']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetClusterCredentials']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionGetClusterCredentialsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetClusterCredentials']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionGetClusterCredentialsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionGetClusterCredentialsMutationKey() {
  return ['#Action=GetClusterCredentials', '/#Action=GetClusterCredentials', 'POST'] as const
}

export function getPostActionGetClusterCredentialsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetClusterCredentials']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetClusterCredentials']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=GetClusterCredentials']['post']>[0]
      options: Parameters<(typeof client)['#Action=GetClusterCredentials']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionGetClusterCredentialsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=GetClusterCredentials'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionGetClusterCredentials<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetClusterCredentials']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetClusterCredentials']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=GetClusterCredentials']['post']>[0]
          options: Parameters<(typeof client)['#Action=GetClusterCredentials']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionGetClusterCredentialsMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionGetClusterCredentialsWithIAMQueryKey(
  options: Parameters<(typeof client)['#Action=GetClusterCredentialsWithIAM']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=GetClusterCredentialsWithIAM',
    '/#Action=GetClusterCredentialsWithIAM',
    keyArgs,
  ] as const
}

export function getActionGetClusterCredentialsWithIAMQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetClusterCredentialsWithIAM']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetClusterCredentialsWithIAM']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=GetClusterCredentialsWithIAM']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetClusterCredentialsWithIAM']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionGetClusterCredentialsWithIAMQueryKey>
  >({
    queryKey: getActionGetClusterCredentialsWithIAMQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=GetClusterCredentialsWithIAM'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionGetClusterCredentialsWithIAM<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetClusterCredentialsWithIAM']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetClusterCredentialsWithIAM']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetClusterCredentialsWithIAM']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionGetClusterCredentialsWithIAMQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetClusterCredentialsWithIAM']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionGetClusterCredentialsWithIAMQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionGetClusterCredentialsWithIAM<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetClusterCredentialsWithIAM']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetClusterCredentialsWithIAM']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetClusterCredentialsWithIAM']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionGetClusterCredentialsWithIAMQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetClusterCredentialsWithIAM']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionGetClusterCredentialsWithIAMQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionGetClusterCredentialsWithIAMMutationKey() {
  return [
    '#Action=GetClusterCredentialsWithIAM',
    '/#Action=GetClusterCredentialsWithIAM',
    'POST',
  ] as const
}

export function getPostActionGetClusterCredentialsWithIAMMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetClusterCredentialsWithIAM']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetClusterCredentialsWithIAM']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=GetClusterCredentialsWithIAM']['post']>[0]
      options: Parameters<(typeof client)['#Action=GetClusterCredentialsWithIAM']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionGetClusterCredentialsWithIAMMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=GetClusterCredentialsWithIAM'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionGetClusterCredentialsWithIAM<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=GetClusterCredentialsWithIAM']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetClusterCredentialsWithIAM']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=GetClusterCredentialsWithIAM']['post']>[0]
          options: Parameters<(typeof client)['#Action=GetClusterCredentialsWithIAM']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionGetClusterCredentialsWithIAMMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionGetReservedNodeExchangeConfigurationOptionsQueryKey(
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

export function getActionGetReservedNodeExchangeConfigurationOptionsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client)['#Action=GetReservedNodeExchangeConfigurationOptions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=GetReservedNodeExchangeConfigurationOptions']['get']>
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client)['#Action=GetReservedNodeExchangeConfigurationOptions']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#Action=GetReservedNodeExchangeConfigurationOptions']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionGetReservedNodeExchangeConfigurationOptionsQueryKey>
  >({
    queryKey: getActionGetReservedNodeExchangeConfigurationOptionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client[
        '#Action=GetReservedNodeExchangeConfigurationOptions'
      ].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useActionGetReservedNodeExchangeConfigurationOptions<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client)['#Action=GetReservedNodeExchangeConfigurationOptions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=GetReservedNodeExchangeConfigurationOptions']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['#Action=GetReservedNodeExchangeConfigurationOptions']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionGetReservedNodeExchangeConfigurationOptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client)['#Action=GetReservedNodeExchangeConfigurationOptions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionGetReservedNodeExchangeConfigurationOptionsQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionGetReservedNodeExchangeConfigurationOptions<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client)['#Action=GetReservedNodeExchangeConfigurationOptions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=GetReservedNodeExchangeConfigurationOptions']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['#Action=GetReservedNodeExchangeConfigurationOptions']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionGetReservedNodeExchangeConfigurationOptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client)['#Action=GetReservedNodeExchangeConfigurationOptions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionGetReservedNodeExchangeConfigurationOptionsQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionGetReservedNodeExchangeConfigurationOptionsMutationKey() {
  return [
    '#Action=GetReservedNodeExchangeConfigurationOptions',
    '/#Action=GetReservedNodeExchangeConfigurationOptions',
    'POST',
  ] as const
}

export function getPostActionGetReservedNodeExchangeConfigurationOptionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=GetReservedNodeExchangeConfigurationOptions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#Action=GetReservedNodeExchangeConfigurationOptions']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#Action=GetReservedNodeExchangeConfigurationOptions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#Action=GetReservedNodeExchangeConfigurationOptions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionGetReservedNodeExchangeConfigurationOptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#Action=GetReservedNodeExchangeConfigurationOptions'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionGetReservedNodeExchangeConfigurationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=GetReservedNodeExchangeConfigurationOptions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['#Action=GetReservedNodeExchangeConfigurationOptions']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['#Action=GetReservedNodeExchangeConfigurationOptions']['post']
          >[0]
          options: Parameters<
            (typeof client)['#Action=GetReservedNodeExchangeConfigurationOptions']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionGetReservedNodeExchangeConfigurationOptionsMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionGetReservedNodeExchangeOfferingsQueryKey(
  options: Parameters<(typeof client)['#Action=GetReservedNodeExchangeOfferings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=GetReservedNodeExchangeOfferings',
    '/#Action=GetReservedNodeExchangeOfferings',
    keyArgs,
  ] as const
}

export function getActionGetReservedNodeExchangeOfferingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetReservedNodeExchangeOfferings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=GetReservedNodeExchangeOfferings']['get']>
    >['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=GetReservedNodeExchangeOfferings']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetReservedNodeExchangeOfferings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionGetReservedNodeExchangeOfferingsQueryKey>
  >({
    queryKey: getActionGetReservedNodeExchangeOfferingsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=GetReservedNodeExchangeOfferings'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionGetReservedNodeExchangeOfferings<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetReservedNodeExchangeOfferings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=GetReservedNodeExchangeOfferings']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetReservedNodeExchangeOfferings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionGetReservedNodeExchangeOfferingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetReservedNodeExchangeOfferings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionGetReservedNodeExchangeOfferingsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionGetReservedNodeExchangeOfferings<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=GetReservedNodeExchangeOfferings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=GetReservedNodeExchangeOfferings']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetReservedNodeExchangeOfferings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionGetReservedNodeExchangeOfferingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=GetReservedNodeExchangeOfferings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionGetReservedNodeExchangeOfferingsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionGetReservedNodeExchangeOfferingsMutationKey() {
  return [
    '#Action=GetReservedNodeExchangeOfferings',
    '/#Action=GetReservedNodeExchangeOfferings',
    'POST',
  ] as const
}

export function getPostActionGetReservedNodeExchangeOfferingsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=GetReservedNodeExchangeOfferings']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=GetReservedNodeExchangeOfferings']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=GetReservedNodeExchangeOfferings']['post']>[0]
      options: Parameters<(typeof client)['#Action=GetReservedNodeExchangeOfferings']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionGetReservedNodeExchangeOfferingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=GetReservedNodeExchangeOfferings'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionGetReservedNodeExchangeOfferings<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=GetReservedNodeExchangeOfferings']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=GetReservedNodeExchangeOfferings']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=GetReservedNodeExchangeOfferings']['post']>[0]
          options: Parameters<
            (typeof client)['#Action=GetReservedNodeExchangeOfferings']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionGetReservedNodeExchangeOfferingsMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionModifyAquaConfigurationQueryKey(
  options: Parameters<(typeof client)['#Action=ModifyAquaConfiguration']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ModifyAquaConfiguration', '/#Action=ModifyAquaConfiguration', keyArgs] as const
}

export function getActionModifyAquaConfigurationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ModifyAquaConfiguration']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyAquaConfiguration']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=ModifyAquaConfiguration']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ModifyAquaConfiguration']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionModifyAquaConfigurationQueryKey>
  >({
    queryKey: getActionModifyAquaConfigurationQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=ModifyAquaConfiguration'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionModifyAquaConfiguration<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ModifyAquaConfiguration']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyAquaConfiguration']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ModifyAquaConfiguration']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionModifyAquaConfigurationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ModifyAquaConfiguration']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionModifyAquaConfigurationQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionModifyAquaConfiguration<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ModifyAquaConfiguration']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyAquaConfiguration']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ModifyAquaConfiguration']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionModifyAquaConfigurationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ModifyAquaConfiguration']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionModifyAquaConfigurationQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionModifyAquaConfigurationMutationKey() {
  return ['#Action=ModifyAquaConfiguration', '/#Action=ModifyAquaConfiguration', 'POST'] as const
}

export function getPostActionModifyAquaConfigurationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyAquaConfiguration']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ModifyAquaConfiguration']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ModifyAquaConfiguration']['post']>[0]
      options: Parameters<(typeof client)['#Action=ModifyAquaConfiguration']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionModifyAquaConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ModifyAquaConfiguration'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionModifyAquaConfiguration<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyAquaConfiguration']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ModifyAquaConfiguration']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=ModifyAquaConfiguration']['post']>[0]
          options: Parameters<(typeof client)['#Action=ModifyAquaConfiguration']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionModifyAquaConfigurationMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionModifyAuthenticationProfileQueryKey(
  options: Parameters<(typeof client)['#Action=ModifyAuthenticationProfile']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=ModifyAuthenticationProfile',
    '/#Action=ModifyAuthenticationProfile',
    keyArgs,
  ] as const
}

export function getActionModifyAuthenticationProfileQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ModifyAuthenticationProfile']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyAuthenticationProfile']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=ModifyAuthenticationProfile']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ModifyAuthenticationProfile']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionModifyAuthenticationProfileQueryKey>
  >({
    queryKey: getActionModifyAuthenticationProfileQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=ModifyAuthenticationProfile'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionModifyAuthenticationProfile<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ModifyAuthenticationProfile']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyAuthenticationProfile']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ModifyAuthenticationProfile']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionModifyAuthenticationProfileQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ModifyAuthenticationProfile']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionModifyAuthenticationProfileQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionModifyAuthenticationProfile<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ModifyAuthenticationProfile']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyAuthenticationProfile']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ModifyAuthenticationProfile']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionModifyAuthenticationProfileQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ModifyAuthenticationProfile']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionModifyAuthenticationProfileQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionModifyAuthenticationProfileMutationKey() {
  return [
    '#Action=ModifyAuthenticationProfile',
    '/#Action=ModifyAuthenticationProfile',
    'POST',
  ] as const
}

export function getPostActionModifyAuthenticationProfileMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyAuthenticationProfile']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ModifyAuthenticationProfile']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ModifyAuthenticationProfile']['post']>[0]
      options: Parameters<(typeof client)['#Action=ModifyAuthenticationProfile']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionModifyAuthenticationProfileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ModifyAuthenticationProfile'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionModifyAuthenticationProfile<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyAuthenticationProfile']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ModifyAuthenticationProfile']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=ModifyAuthenticationProfile']['post']>[0]
          options: Parameters<(typeof client)['#Action=ModifyAuthenticationProfile']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionModifyAuthenticationProfileMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionModifyClusterQueryKey(
  options: Parameters<(typeof client)['#Action=ModifyCluster']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ModifyCluster', '/#Action=ModifyCluster', keyArgs] as const
}

export function getActionModifyClusterQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ModifyCluster']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyCluster']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=ModifyCluster']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ModifyCluster']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionModifyClusterQueryKey>
  >({
    queryKey: getActionModifyClusterQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=ModifyCluster'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionModifyCluster<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ModifyCluster']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyCluster']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ModifyCluster']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionModifyClusterQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ModifyCluster']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionModifyClusterQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionModifyCluster<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ModifyCluster']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyCluster']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ModifyCluster']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionModifyClusterQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ModifyCluster']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionModifyClusterQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionModifyClusterMutationKey() {
  return ['#Action=ModifyCluster', '/#Action=ModifyCluster', 'POST'] as const
}

export function getPostActionModifyClusterMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyCluster']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ModifyCluster']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ModifyCluster']['post']>[0]
      options: Parameters<(typeof client)['#Action=ModifyCluster']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionModifyClusterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ModifyCluster'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionModifyCluster<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyCluster']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ModifyCluster']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=ModifyCluster']['post']>[0]
          options: Parameters<(typeof client)['#Action=ModifyCluster']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionModifyClusterMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionModifyClusterDbRevisionQueryKey(
  options: Parameters<(typeof client)['#Action=ModifyClusterDbRevision']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ModifyClusterDbRevision', '/#Action=ModifyClusterDbRevision', keyArgs] as const
}

export function getActionModifyClusterDbRevisionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ModifyClusterDbRevision']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyClusterDbRevision']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=ModifyClusterDbRevision']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ModifyClusterDbRevision']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionModifyClusterDbRevisionQueryKey>
  >({
    queryKey: getActionModifyClusterDbRevisionQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=ModifyClusterDbRevision'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionModifyClusterDbRevision<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ModifyClusterDbRevision']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyClusterDbRevision']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ModifyClusterDbRevision']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionModifyClusterDbRevisionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ModifyClusterDbRevision']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionModifyClusterDbRevisionQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionModifyClusterDbRevision<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ModifyClusterDbRevision']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyClusterDbRevision']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ModifyClusterDbRevision']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionModifyClusterDbRevisionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ModifyClusterDbRevision']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionModifyClusterDbRevisionQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionModifyClusterDbRevisionMutationKey() {
  return ['#Action=ModifyClusterDbRevision', '/#Action=ModifyClusterDbRevision', 'POST'] as const
}

export function getPostActionModifyClusterDbRevisionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyClusterDbRevision']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ModifyClusterDbRevision']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ModifyClusterDbRevision']['post']>[0]
      options: Parameters<(typeof client)['#Action=ModifyClusterDbRevision']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionModifyClusterDbRevisionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ModifyClusterDbRevision'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionModifyClusterDbRevision<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyClusterDbRevision']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ModifyClusterDbRevision']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=ModifyClusterDbRevision']['post']>[0]
          options: Parameters<(typeof client)['#Action=ModifyClusterDbRevision']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionModifyClusterDbRevisionMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionModifyClusterIamRolesQueryKey(
  options: Parameters<(typeof client)['#Action=ModifyClusterIamRoles']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ModifyClusterIamRoles', '/#Action=ModifyClusterIamRoles', keyArgs] as const
}

export function getActionModifyClusterIamRolesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ModifyClusterIamRoles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyClusterIamRoles']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=ModifyClusterIamRoles']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ModifyClusterIamRoles']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionModifyClusterIamRolesQueryKey>
  >({
    queryKey: getActionModifyClusterIamRolesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=ModifyClusterIamRoles'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionModifyClusterIamRoles<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ModifyClusterIamRoles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyClusterIamRoles']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ModifyClusterIamRoles']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionModifyClusterIamRolesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ModifyClusterIamRoles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionModifyClusterIamRolesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionModifyClusterIamRoles<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ModifyClusterIamRoles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyClusterIamRoles']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ModifyClusterIamRoles']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionModifyClusterIamRolesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ModifyClusterIamRoles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionModifyClusterIamRolesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionModifyClusterIamRolesMutationKey() {
  return ['#Action=ModifyClusterIamRoles', '/#Action=ModifyClusterIamRoles', 'POST'] as const
}

export function getPostActionModifyClusterIamRolesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyClusterIamRoles']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ModifyClusterIamRoles']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ModifyClusterIamRoles']['post']>[0]
      options: Parameters<(typeof client)['#Action=ModifyClusterIamRoles']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionModifyClusterIamRolesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ModifyClusterIamRoles'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionModifyClusterIamRoles<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyClusterIamRoles']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ModifyClusterIamRoles']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=ModifyClusterIamRoles']['post']>[0]
          options: Parameters<(typeof client)['#Action=ModifyClusterIamRoles']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionModifyClusterIamRolesMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionModifyClusterMaintenanceQueryKey(
  options: Parameters<(typeof client)['#Action=ModifyClusterMaintenance']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ModifyClusterMaintenance', '/#Action=ModifyClusterMaintenance', keyArgs] as const
}

export function getActionModifyClusterMaintenanceQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ModifyClusterMaintenance']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyClusterMaintenance']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=ModifyClusterMaintenance']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ModifyClusterMaintenance']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionModifyClusterMaintenanceQueryKey>
  >({
    queryKey: getActionModifyClusterMaintenanceQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=ModifyClusterMaintenance'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionModifyClusterMaintenance<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ModifyClusterMaintenance']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyClusterMaintenance']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ModifyClusterMaintenance']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionModifyClusterMaintenanceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ModifyClusterMaintenance']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionModifyClusterMaintenanceQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionModifyClusterMaintenance<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ModifyClusterMaintenance']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyClusterMaintenance']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ModifyClusterMaintenance']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionModifyClusterMaintenanceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ModifyClusterMaintenance']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionModifyClusterMaintenanceQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionModifyClusterMaintenanceMutationKey() {
  return ['#Action=ModifyClusterMaintenance', '/#Action=ModifyClusterMaintenance', 'POST'] as const
}

export function getPostActionModifyClusterMaintenanceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyClusterMaintenance']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ModifyClusterMaintenance']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ModifyClusterMaintenance']['post']>[0]
      options: Parameters<(typeof client)['#Action=ModifyClusterMaintenance']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionModifyClusterMaintenanceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ModifyClusterMaintenance'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionModifyClusterMaintenance<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyClusterMaintenance']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ModifyClusterMaintenance']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=ModifyClusterMaintenance']['post']>[0]
          options: Parameters<(typeof client)['#Action=ModifyClusterMaintenance']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionModifyClusterMaintenanceMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionModifyClusterParameterGroupQueryKey(
  options: Parameters<(typeof client)['#Action=ModifyClusterParameterGroup']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=ModifyClusterParameterGroup',
    '/#Action=ModifyClusterParameterGroup',
    keyArgs,
  ] as const
}

export function getActionModifyClusterParameterGroupQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ModifyClusterParameterGroup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyClusterParameterGroup']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=ModifyClusterParameterGroup']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ModifyClusterParameterGroup']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionModifyClusterParameterGroupQueryKey>
  >({
    queryKey: getActionModifyClusterParameterGroupQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=ModifyClusterParameterGroup'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionModifyClusterParameterGroup<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ModifyClusterParameterGroup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyClusterParameterGroup']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ModifyClusterParameterGroup']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionModifyClusterParameterGroupQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ModifyClusterParameterGroup']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionModifyClusterParameterGroupQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionModifyClusterParameterGroup<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ModifyClusterParameterGroup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyClusterParameterGroup']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ModifyClusterParameterGroup']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionModifyClusterParameterGroupQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ModifyClusterParameterGroup']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionModifyClusterParameterGroupQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionModifyClusterParameterGroupMutationKey() {
  return [
    '#Action=ModifyClusterParameterGroup',
    '/#Action=ModifyClusterParameterGroup',
    'POST',
  ] as const
}

export function getPostActionModifyClusterParameterGroupMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyClusterParameterGroup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ModifyClusterParameterGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ModifyClusterParameterGroup']['post']>[0]
      options: Parameters<(typeof client)['#Action=ModifyClusterParameterGroup']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionModifyClusterParameterGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ModifyClusterParameterGroup'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionModifyClusterParameterGroup<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyClusterParameterGroup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ModifyClusterParameterGroup']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=ModifyClusterParameterGroup']['post']>[0]
          options: Parameters<(typeof client)['#Action=ModifyClusterParameterGroup']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionModifyClusterParameterGroupMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionModifyClusterSnapshotQueryKey(
  options: Parameters<(typeof client)['#Action=ModifyClusterSnapshot']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ModifyClusterSnapshot', '/#Action=ModifyClusterSnapshot', keyArgs] as const
}

export function getActionModifyClusterSnapshotQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ModifyClusterSnapshot']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyClusterSnapshot']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=ModifyClusterSnapshot']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ModifyClusterSnapshot']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionModifyClusterSnapshotQueryKey>
  >({
    queryKey: getActionModifyClusterSnapshotQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=ModifyClusterSnapshot'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionModifyClusterSnapshot<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ModifyClusterSnapshot']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyClusterSnapshot']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ModifyClusterSnapshot']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionModifyClusterSnapshotQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ModifyClusterSnapshot']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionModifyClusterSnapshotQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionModifyClusterSnapshot<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ModifyClusterSnapshot']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyClusterSnapshot']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ModifyClusterSnapshot']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionModifyClusterSnapshotQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ModifyClusterSnapshot']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionModifyClusterSnapshotQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionModifyClusterSnapshotMutationKey() {
  return ['#Action=ModifyClusterSnapshot', '/#Action=ModifyClusterSnapshot', 'POST'] as const
}

export function getPostActionModifyClusterSnapshotMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyClusterSnapshot']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ModifyClusterSnapshot']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ModifyClusterSnapshot']['post']>[0]
      options: Parameters<(typeof client)['#Action=ModifyClusterSnapshot']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionModifyClusterSnapshotMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ModifyClusterSnapshot'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionModifyClusterSnapshot<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyClusterSnapshot']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ModifyClusterSnapshot']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=ModifyClusterSnapshot']['post']>[0]
          options: Parameters<(typeof client)['#Action=ModifyClusterSnapshot']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionModifyClusterSnapshotMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionModifyClusterSnapshotScheduleQueryKey(
  options: Parameters<(typeof client)['#Action=ModifyClusterSnapshotSchedule']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=ModifyClusterSnapshotSchedule',
    '/#Action=ModifyClusterSnapshotSchedule',
    keyArgs,
  ] as const
}

export function getActionModifyClusterSnapshotScheduleQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ModifyClusterSnapshotSchedule']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyClusterSnapshotSchedule']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=ModifyClusterSnapshotSchedule']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ModifyClusterSnapshotSchedule']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionModifyClusterSnapshotScheduleQueryKey>
  >({
    queryKey: getActionModifyClusterSnapshotScheduleQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=ModifyClusterSnapshotSchedule'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionModifyClusterSnapshotSchedule<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ModifyClusterSnapshotSchedule']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyClusterSnapshotSchedule']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ModifyClusterSnapshotSchedule']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionModifyClusterSnapshotScheduleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ModifyClusterSnapshotSchedule']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionModifyClusterSnapshotScheduleQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionModifyClusterSnapshotSchedule<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ModifyClusterSnapshotSchedule']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyClusterSnapshotSchedule']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ModifyClusterSnapshotSchedule']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionModifyClusterSnapshotScheduleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ModifyClusterSnapshotSchedule']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionModifyClusterSnapshotScheduleQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionModifyClusterSnapshotScheduleMutationKey() {
  return [
    '#Action=ModifyClusterSnapshotSchedule',
    '/#Action=ModifyClusterSnapshotSchedule',
    'POST',
  ] as const
}

export function getPostActionModifyClusterSnapshotScheduleMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyClusterSnapshotSchedule']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ModifyClusterSnapshotSchedule']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ModifyClusterSnapshotSchedule']['post']>[0]
      options: Parameters<(typeof client)['#Action=ModifyClusterSnapshotSchedule']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionModifyClusterSnapshotScheduleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ModifyClusterSnapshotSchedule'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionModifyClusterSnapshotSchedule<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyClusterSnapshotSchedule']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ModifyClusterSnapshotSchedule']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=ModifyClusterSnapshotSchedule']['post']>[0]
          options: Parameters<(typeof client)['#Action=ModifyClusterSnapshotSchedule']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionModifyClusterSnapshotScheduleMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionModifyClusterSubnetGroupQueryKey(
  options: Parameters<(typeof client)['#Action=ModifyClusterSubnetGroup']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ModifyClusterSubnetGroup', '/#Action=ModifyClusterSubnetGroup', keyArgs] as const
}

export function getActionModifyClusterSubnetGroupQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ModifyClusterSubnetGroup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyClusterSubnetGroup']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=ModifyClusterSubnetGroup']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ModifyClusterSubnetGroup']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionModifyClusterSubnetGroupQueryKey>
  >({
    queryKey: getActionModifyClusterSubnetGroupQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=ModifyClusterSubnetGroup'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionModifyClusterSubnetGroup<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ModifyClusterSubnetGroup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyClusterSubnetGroup']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ModifyClusterSubnetGroup']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionModifyClusterSubnetGroupQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ModifyClusterSubnetGroup']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionModifyClusterSubnetGroupQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionModifyClusterSubnetGroup<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ModifyClusterSubnetGroup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyClusterSubnetGroup']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ModifyClusterSubnetGroup']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionModifyClusterSubnetGroupQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ModifyClusterSubnetGroup']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionModifyClusterSubnetGroupQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionModifyClusterSubnetGroupMutationKey() {
  return ['#Action=ModifyClusterSubnetGroup', '/#Action=ModifyClusterSubnetGroup', 'POST'] as const
}

export function getPostActionModifyClusterSubnetGroupMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyClusterSubnetGroup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ModifyClusterSubnetGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ModifyClusterSubnetGroup']['post']>[0]
      options: Parameters<(typeof client)['#Action=ModifyClusterSubnetGroup']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionModifyClusterSubnetGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ModifyClusterSubnetGroup'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionModifyClusterSubnetGroup<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyClusterSubnetGroup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ModifyClusterSubnetGroup']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=ModifyClusterSubnetGroup']['post']>[0]
          options: Parameters<(typeof client)['#Action=ModifyClusterSubnetGroup']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionModifyClusterSubnetGroupMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionModifyEndpointAccessQueryKey(
  options: Parameters<(typeof client)['#Action=ModifyEndpointAccess']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ModifyEndpointAccess', '/#Action=ModifyEndpointAccess', keyArgs] as const
}

export function getActionModifyEndpointAccessQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ModifyEndpointAccess']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyEndpointAccess']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=ModifyEndpointAccess']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ModifyEndpointAccess']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionModifyEndpointAccessQueryKey>
  >({
    queryKey: getActionModifyEndpointAccessQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=ModifyEndpointAccess'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionModifyEndpointAccess<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ModifyEndpointAccess']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyEndpointAccess']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ModifyEndpointAccess']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionModifyEndpointAccessQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ModifyEndpointAccess']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionModifyEndpointAccessQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionModifyEndpointAccess<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ModifyEndpointAccess']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyEndpointAccess']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ModifyEndpointAccess']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionModifyEndpointAccessQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ModifyEndpointAccess']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionModifyEndpointAccessQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionModifyEndpointAccessMutationKey() {
  return ['#Action=ModifyEndpointAccess', '/#Action=ModifyEndpointAccess', 'POST'] as const
}

export function getPostActionModifyEndpointAccessMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyEndpointAccess']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ModifyEndpointAccess']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ModifyEndpointAccess']['post']>[0]
      options: Parameters<(typeof client)['#Action=ModifyEndpointAccess']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionModifyEndpointAccessMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ModifyEndpointAccess'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionModifyEndpointAccess<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyEndpointAccess']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ModifyEndpointAccess']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=ModifyEndpointAccess']['post']>[0]
          options: Parameters<(typeof client)['#Action=ModifyEndpointAccess']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionModifyEndpointAccessMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionModifyEventSubscriptionQueryKey(
  options: Parameters<(typeof client)['#Action=ModifyEventSubscription']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ModifyEventSubscription', '/#Action=ModifyEventSubscription', keyArgs] as const
}

export function getActionModifyEventSubscriptionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ModifyEventSubscription']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyEventSubscription']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=ModifyEventSubscription']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ModifyEventSubscription']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionModifyEventSubscriptionQueryKey>
  >({
    queryKey: getActionModifyEventSubscriptionQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=ModifyEventSubscription'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionModifyEventSubscription<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ModifyEventSubscription']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyEventSubscription']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ModifyEventSubscription']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionModifyEventSubscriptionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ModifyEventSubscription']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionModifyEventSubscriptionQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionModifyEventSubscription<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ModifyEventSubscription']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyEventSubscription']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ModifyEventSubscription']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionModifyEventSubscriptionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ModifyEventSubscription']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionModifyEventSubscriptionQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionModifyEventSubscriptionMutationKey() {
  return ['#Action=ModifyEventSubscription', '/#Action=ModifyEventSubscription', 'POST'] as const
}

export function getPostActionModifyEventSubscriptionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyEventSubscription']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ModifyEventSubscription']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ModifyEventSubscription']['post']>[0]
      options: Parameters<(typeof client)['#Action=ModifyEventSubscription']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionModifyEventSubscriptionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ModifyEventSubscription'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionModifyEventSubscription<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyEventSubscription']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ModifyEventSubscription']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=ModifyEventSubscription']['post']>[0]
          options: Parameters<(typeof client)['#Action=ModifyEventSubscription']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionModifyEventSubscriptionMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionModifyScheduledActionQueryKey(
  options: Parameters<(typeof client)['#Action=ModifyScheduledAction']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ModifyScheduledAction', '/#Action=ModifyScheduledAction', keyArgs] as const
}

export function getActionModifyScheduledActionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ModifyScheduledAction']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyScheduledAction']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=ModifyScheduledAction']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ModifyScheduledAction']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionModifyScheduledActionQueryKey>
  >({
    queryKey: getActionModifyScheduledActionQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=ModifyScheduledAction'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionModifyScheduledAction<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ModifyScheduledAction']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyScheduledAction']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ModifyScheduledAction']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionModifyScheduledActionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ModifyScheduledAction']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionModifyScheduledActionQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionModifyScheduledAction<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ModifyScheduledAction']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyScheduledAction']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ModifyScheduledAction']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionModifyScheduledActionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ModifyScheduledAction']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionModifyScheduledActionQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionModifyScheduledActionMutationKey() {
  return ['#Action=ModifyScheduledAction', '/#Action=ModifyScheduledAction', 'POST'] as const
}

export function getPostActionModifyScheduledActionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyScheduledAction']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ModifyScheduledAction']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ModifyScheduledAction']['post']>[0]
      options: Parameters<(typeof client)['#Action=ModifyScheduledAction']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionModifyScheduledActionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ModifyScheduledAction'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionModifyScheduledAction<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyScheduledAction']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ModifyScheduledAction']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=ModifyScheduledAction']['post']>[0]
          options: Parameters<(typeof client)['#Action=ModifyScheduledAction']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionModifyScheduledActionMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionModifySnapshotCopyRetentionPeriodQueryKey(
  options: Parameters<(typeof client)['#Action=ModifySnapshotCopyRetentionPeriod']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=ModifySnapshotCopyRetentionPeriod',
    '/#Action=ModifySnapshotCopyRetentionPeriod',
    keyArgs,
  ] as const
}

export function getActionModifySnapshotCopyRetentionPeriodQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ModifySnapshotCopyRetentionPeriod']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=ModifySnapshotCopyRetentionPeriod']['get']>
    >['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=ModifySnapshotCopyRetentionPeriod']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ModifySnapshotCopyRetentionPeriod']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionModifySnapshotCopyRetentionPeriodQueryKey>
  >({
    queryKey: getActionModifySnapshotCopyRetentionPeriodQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=ModifySnapshotCopyRetentionPeriod'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionModifySnapshotCopyRetentionPeriod<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ModifySnapshotCopyRetentionPeriod']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=ModifySnapshotCopyRetentionPeriod']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ModifySnapshotCopyRetentionPeriod']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionModifySnapshotCopyRetentionPeriodQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ModifySnapshotCopyRetentionPeriod']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionModifySnapshotCopyRetentionPeriodQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionModifySnapshotCopyRetentionPeriod<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ModifySnapshotCopyRetentionPeriod']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=ModifySnapshotCopyRetentionPeriod']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ModifySnapshotCopyRetentionPeriod']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionModifySnapshotCopyRetentionPeriodQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ModifySnapshotCopyRetentionPeriod']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionModifySnapshotCopyRetentionPeriodQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionModifySnapshotCopyRetentionPeriodMutationKey() {
  return [
    '#Action=ModifySnapshotCopyRetentionPeriod',
    '/#Action=ModifySnapshotCopyRetentionPeriod',
    'POST',
  ] as const
}

export function getPostActionModifySnapshotCopyRetentionPeriodMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=ModifySnapshotCopyRetentionPeriod']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ModifySnapshotCopyRetentionPeriod']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ModifySnapshotCopyRetentionPeriod']['post']>[0]
      options: Parameters<(typeof client)['#Action=ModifySnapshotCopyRetentionPeriod']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionModifySnapshotCopyRetentionPeriodMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ModifySnapshotCopyRetentionPeriod'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionModifySnapshotCopyRetentionPeriod<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=ModifySnapshotCopyRetentionPeriod']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ModifySnapshotCopyRetentionPeriod']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=ModifySnapshotCopyRetentionPeriod']['post']>[0]
          options: Parameters<
            (typeof client)['#Action=ModifySnapshotCopyRetentionPeriod']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionModifySnapshotCopyRetentionPeriodMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionModifySnapshotScheduleQueryKey(
  options: Parameters<(typeof client)['#Action=ModifySnapshotSchedule']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ModifySnapshotSchedule', '/#Action=ModifySnapshotSchedule', keyArgs] as const
}

export function getActionModifySnapshotScheduleQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ModifySnapshotSchedule']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifySnapshotSchedule']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=ModifySnapshotSchedule']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ModifySnapshotSchedule']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionModifySnapshotScheduleQueryKey>
  >({
    queryKey: getActionModifySnapshotScheduleQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=ModifySnapshotSchedule'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionModifySnapshotSchedule<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ModifySnapshotSchedule']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifySnapshotSchedule']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ModifySnapshotSchedule']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionModifySnapshotScheduleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ModifySnapshotSchedule']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionModifySnapshotScheduleQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionModifySnapshotSchedule<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ModifySnapshotSchedule']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifySnapshotSchedule']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ModifySnapshotSchedule']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionModifySnapshotScheduleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ModifySnapshotSchedule']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionModifySnapshotScheduleQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionModifySnapshotScheduleMutationKey() {
  return ['#Action=ModifySnapshotSchedule', '/#Action=ModifySnapshotSchedule', 'POST'] as const
}

export function getPostActionModifySnapshotScheduleMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifySnapshotSchedule']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ModifySnapshotSchedule']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ModifySnapshotSchedule']['post']>[0]
      options: Parameters<(typeof client)['#Action=ModifySnapshotSchedule']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionModifySnapshotScheduleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ModifySnapshotSchedule'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionModifySnapshotSchedule<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifySnapshotSchedule']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ModifySnapshotSchedule']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=ModifySnapshotSchedule']['post']>[0]
          options: Parameters<(typeof client)['#Action=ModifySnapshotSchedule']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionModifySnapshotScheduleMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionModifyUsageLimitQueryKey(
  options: Parameters<(typeof client)['#Action=ModifyUsageLimit']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ModifyUsageLimit', '/#Action=ModifyUsageLimit', keyArgs] as const
}

export function getActionModifyUsageLimitQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ModifyUsageLimit']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyUsageLimit']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=ModifyUsageLimit']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ModifyUsageLimit']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionModifyUsageLimitQueryKey>
  >({
    queryKey: getActionModifyUsageLimitQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=ModifyUsageLimit'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionModifyUsageLimit<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ModifyUsageLimit']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyUsageLimit']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ModifyUsageLimit']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionModifyUsageLimitQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ModifyUsageLimit']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionModifyUsageLimitQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionModifyUsageLimit<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ModifyUsageLimit']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyUsageLimit']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ModifyUsageLimit']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionModifyUsageLimitQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ModifyUsageLimit']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionModifyUsageLimitQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionModifyUsageLimitMutationKey() {
  return ['#Action=ModifyUsageLimit', '/#Action=ModifyUsageLimit', 'POST'] as const
}

export function getPostActionModifyUsageLimitMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyUsageLimit']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ModifyUsageLimit']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ModifyUsageLimit']['post']>[0]
      options: Parameters<(typeof client)['#Action=ModifyUsageLimit']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionModifyUsageLimitMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ModifyUsageLimit'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionModifyUsageLimit<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyUsageLimit']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ModifyUsageLimit']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=ModifyUsageLimit']['post']>[0]
          options: Parameters<(typeof client)['#Action=ModifyUsageLimit']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionModifyUsageLimitMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionPauseClusterQueryKey(
  options: Parameters<(typeof client)['#Action=PauseCluster']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=PauseCluster', '/#Action=PauseCluster', keyArgs] as const
}

export function getActionPauseClusterQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=PauseCluster']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PauseCluster']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=PauseCluster']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=PauseCluster']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionPauseClusterQueryKey>
  >({
    queryKey: getActionPauseClusterQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=PauseCluster'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionPauseCluster<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=PauseCluster']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PauseCluster']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=PauseCluster']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionPauseClusterQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=PauseCluster']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionPauseClusterQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionPauseCluster<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=PauseCluster']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PauseCluster']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=PauseCluster']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionPauseClusterQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=PauseCluster']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionPauseClusterQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionPauseClusterMutationKey() {
  return ['#Action=PauseCluster', '/#Action=PauseCluster', 'POST'] as const
}

export function getPostActionPauseClusterMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PauseCluster']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=PauseCluster']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=PauseCluster']['post']>[0]
      options: Parameters<(typeof client)['#Action=PauseCluster']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionPauseClusterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=PauseCluster'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionPauseCluster<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PauseCluster']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=PauseCluster']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=PauseCluster']['post']>[0]
          options: Parameters<(typeof client)['#Action=PauseCluster']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionPauseClusterMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionPurchaseReservedNodeOfferingQueryKey(
  options: Parameters<(typeof client)['#Action=PurchaseReservedNodeOffering']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=PurchaseReservedNodeOffering',
    '/#Action=PurchaseReservedNodeOffering',
    keyArgs,
  ] as const
}

export function getActionPurchaseReservedNodeOfferingQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=PurchaseReservedNodeOffering']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PurchaseReservedNodeOffering']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=PurchaseReservedNodeOffering']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=PurchaseReservedNodeOffering']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionPurchaseReservedNodeOfferingQueryKey>
  >({
    queryKey: getActionPurchaseReservedNodeOfferingQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=PurchaseReservedNodeOffering'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionPurchaseReservedNodeOffering<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=PurchaseReservedNodeOffering']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PurchaseReservedNodeOffering']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=PurchaseReservedNodeOffering']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionPurchaseReservedNodeOfferingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=PurchaseReservedNodeOffering']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionPurchaseReservedNodeOfferingQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionPurchaseReservedNodeOffering<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=PurchaseReservedNodeOffering']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PurchaseReservedNodeOffering']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=PurchaseReservedNodeOffering']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionPurchaseReservedNodeOfferingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=PurchaseReservedNodeOffering']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionPurchaseReservedNodeOfferingQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionPurchaseReservedNodeOfferingMutationKey() {
  return [
    '#Action=PurchaseReservedNodeOffering',
    '/#Action=PurchaseReservedNodeOffering',
    'POST',
  ] as const
}

export function getPostActionPurchaseReservedNodeOfferingMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PurchaseReservedNodeOffering']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=PurchaseReservedNodeOffering']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=PurchaseReservedNodeOffering']['post']>[0]
      options: Parameters<(typeof client)['#Action=PurchaseReservedNodeOffering']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionPurchaseReservedNodeOfferingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=PurchaseReservedNodeOffering'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionPurchaseReservedNodeOffering<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=PurchaseReservedNodeOffering']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=PurchaseReservedNodeOffering']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=PurchaseReservedNodeOffering']['post']>[0]
          options: Parameters<(typeof client)['#Action=PurchaseReservedNodeOffering']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionPurchaseReservedNodeOfferingMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionRebootClusterQueryKey(
  options: Parameters<(typeof client)['#Action=RebootCluster']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=RebootCluster', '/#Action=RebootCluster', keyArgs] as const
}

export function getActionRebootClusterQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=RebootCluster']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RebootCluster']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=RebootCluster']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=RebootCluster']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionRebootClusterQueryKey>
  >({
    queryKey: getActionRebootClusterQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=RebootCluster'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionRebootCluster<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=RebootCluster']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RebootCluster']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=RebootCluster']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionRebootClusterQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=RebootCluster']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionRebootClusterQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionRebootCluster<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=RebootCluster']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RebootCluster']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=RebootCluster']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionRebootClusterQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=RebootCluster']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionRebootClusterQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionRebootClusterMutationKey() {
  return ['#Action=RebootCluster', '/#Action=RebootCluster', 'POST'] as const
}

export function getPostActionRebootClusterMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RebootCluster']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=RebootCluster']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=RebootCluster']['post']>[0]
      options: Parameters<(typeof client)['#Action=RebootCluster']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionRebootClusterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=RebootCluster'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionRebootCluster<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RebootCluster']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=RebootCluster']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=RebootCluster']['post']>[0]
          options: Parameters<(typeof client)['#Action=RebootCluster']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionRebootClusterMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionRejectDataShareQueryKey(
  options: Parameters<(typeof client)['#Action=RejectDataShare']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=RejectDataShare', '/#Action=RejectDataShare', keyArgs] as const
}

export function getActionRejectDataShareQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=RejectDataShare']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RejectDataShare']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=RejectDataShare']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=RejectDataShare']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionRejectDataShareQueryKey>
  >({
    queryKey: getActionRejectDataShareQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=RejectDataShare'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionRejectDataShare<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=RejectDataShare']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RejectDataShare']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=RejectDataShare']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionRejectDataShareQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=RejectDataShare']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionRejectDataShareQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionRejectDataShare<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=RejectDataShare']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RejectDataShare']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=RejectDataShare']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionRejectDataShareQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=RejectDataShare']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionRejectDataShareQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionRejectDataShareMutationKey() {
  return ['#Action=RejectDataShare', '/#Action=RejectDataShare', 'POST'] as const
}

export function getPostActionRejectDataShareMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RejectDataShare']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=RejectDataShare']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=RejectDataShare']['post']>[0]
      options: Parameters<(typeof client)['#Action=RejectDataShare']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionRejectDataShareMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=RejectDataShare'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionRejectDataShare<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RejectDataShare']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=RejectDataShare']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=RejectDataShare']['post']>[0]
          options: Parameters<(typeof client)['#Action=RejectDataShare']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionRejectDataShareMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionResetClusterParameterGroupQueryKey(
  options: Parameters<(typeof client)['#Action=ResetClusterParameterGroup']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=ResetClusterParameterGroup',
    '/#Action=ResetClusterParameterGroup',
    keyArgs,
  ] as const
}

export function getActionResetClusterParameterGroupQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ResetClusterParameterGroup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ResetClusterParameterGroup']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=ResetClusterParameterGroup']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ResetClusterParameterGroup']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionResetClusterParameterGroupQueryKey>
  >({
    queryKey: getActionResetClusterParameterGroupQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=ResetClusterParameterGroup'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionResetClusterParameterGroup<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ResetClusterParameterGroup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ResetClusterParameterGroup']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ResetClusterParameterGroup']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionResetClusterParameterGroupQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ResetClusterParameterGroup']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionResetClusterParameterGroupQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionResetClusterParameterGroup<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ResetClusterParameterGroup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ResetClusterParameterGroup']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ResetClusterParameterGroup']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionResetClusterParameterGroupQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ResetClusterParameterGroup']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionResetClusterParameterGroupQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionResetClusterParameterGroupMutationKey() {
  return [
    '#Action=ResetClusterParameterGroup',
    '/#Action=ResetClusterParameterGroup',
    'POST',
  ] as const
}

export function getPostActionResetClusterParameterGroupMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ResetClusterParameterGroup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ResetClusterParameterGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ResetClusterParameterGroup']['post']>[0]
      options: Parameters<(typeof client)['#Action=ResetClusterParameterGroup']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionResetClusterParameterGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ResetClusterParameterGroup'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionResetClusterParameterGroup<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ResetClusterParameterGroup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ResetClusterParameterGroup']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=ResetClusterParameterGroup']['post']>[0]
          options: Parameters<(typeof client)['#Action=ResetClusterParameterGroup']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionResetClusterParameterGroupMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionResizeClusterQueryKey(
  options: Parameters<(typeof client)['#Action=ResizeCluster']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ResizeCluster', '/#Action=ResizeCluster', keyArgs] as const
}

export function getActionResizeClusterQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ResizeCluster']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ResizeCluster']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=ResizeCluster']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ResizeCluster']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionResizeClusterQueryKey>
  >({
    queryKey: getActionResizeClusterQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=ResizeCluster'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionResizeCluster<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ResizeCluster']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ResizeCluster']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ResizeCluster']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionResizeClusterQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ResizeCluster']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionResizeClusterQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionResizeCluster<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ResizeCluster']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ResizeCluster']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ResizeCluster']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionResizeClusterQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ResizeCluster']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionResizeClusterQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionResizeClusterMutationKey() {
  return ['#Action=ResizeCluster', '/#Action=ResizeCluster', 'POST'] as const
}

export function getPostActionResizeClusterMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ResizeCluster']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ResizeCluster']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ResizeCluster']['post']>[0]
      options: Parameters<(typeof client)['#Action=ResizeCluster']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionResizeClusterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ResizeCluster'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionResizeCluster<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ResizeCluster']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ResizeCluster']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=ResizeCluster']['post']>[0]
          options: Parameters<(typeof client)['#Action=ResizeCluster']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionResizeClusterMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionRestoreFromClusterSnapshotQueryKey(
  options: Parameters<(typeof client)['#Action=RestoreFromClusterSnapshot']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=RestoreFromClusterSnapshot',
    '/#Action=RestoreFromClusterSnapshot',
    keyArgs,
  ] as const
}

export function getActionRestoreFromClusterSnapshotQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=RestoreFromClusterSnapshot']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RestoreFromClusterSnapshot']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=RestoreFromClusterSnapshot']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=RestoreFromClusterSnapshot']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionRestoreFromClusterSnapshotQueryKey>
  >({
    queryKey: getActionRestoreFromClusterSnapshotQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=RestoreFromClusterSnapshot'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionRestoreFromClusterSnapshot<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=RestoreFromClusterSnapshot']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RestoreFromClusterSnapshot']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=RestoreFromClusterSnapshot']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionRestoreFromClusterSnapshotQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=RestoreFromClusterSnapshot']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionRestoreFromClusterSnapshotQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionRestoreFromClusterSnapshot<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=RestoreFromClusterSnapshot']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RestoreFromClusterSnapshot']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=RestoreFromClusterSnapshot']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionRestoreFromClusterSnapshotQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=RestoreFromClusterSnapshot']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionRestoreFromClusterSnapshotQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionRestoreFromClusterSnapshotMutationKey() {
  return [
    '#Action=RestoreFromClusterSnapshot',
    '/#Action=RestoreFromClusterSnapshot',
    'POST',
  ] as const
}

export function getPostActionRestoreFromClusterSnapshotMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RestoreFromClusterSnapshot']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=RestoreFromClusterSnapshot']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=RestoreFromClusterSnapshot']['post']>[0]
      options: Parameters<(typeof client)['#Action=RestoreFromClusterSnapshot']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionRestoreFromClusterSnapshotMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=RestoreFromClusterSnapshot'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionRestoreFromClusterSnapshot<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RestoreFromClusterSnapshot']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=RestoreFromClusterSnapshot']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=RestoreFromClusterSnapshot']['post']>[0]
          options: Parameters<(typeof client)['#Action=RestoreFromClusterSnapshot']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionRestoreFromClusterSnapshotMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionRestoreTableFromClusterSnapshotQueryKey(
  options: Parameters<(typeof client)['#Action=RestoreTableFromClusterSnapshot']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=RestoreTableFromClusterSnapshot',
    '/#Action=RestoreTableFromClusterSnapshot',
    keyArgs,
  ] as const
}

export function getActionRestoreTableFromClusterSnapshotQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=RestoreTableFromClusterSnapshot']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RestoreTableFromClusterSnapshot']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=RestoreTableFromClusterSnapshot']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=RestoreTableFromClusterSnapshot']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionRestoreTableFromClusterSnapshotQueryKey>
  >({
    queryKey: getActionRestoreTableFromClusterSnapshotQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=RestoreTableFromClusterSnapshot'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionRestoreTableFromClusterSnapshot<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=RestoreTableFromClusterSnapshot']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RestoreTableFromClusterSnapshot']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=RestoreTableFromClusterSnapshot']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionRestoreTableFromClusterSnapshotQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=RestoreTableFromClusterSnapshot']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionRestoreTableFromClusterSnapshotQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionRestoreTableFromClusterSnapshot<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=RestoreTableFromClusterSnapshot']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RestoreTableFromClusterSnapshot']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=RestoreTableFromClusterSnapshot']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionRestoreTableFromClusterSnapshotQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=RestoreTableFromClusterSnapshot']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionRestoreTableFromClusterSnapshotQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionRestoreTableFromClusterSnapshotMutationKey() {
  return [
    '#Action=RestoreTableFromClusterSnapshot',
    '/#Action=RestoreTableFromClusterSnapshot',
    'POST',
  ] as const
}

export function getPostActionRestoreTableFromClusterSnapshotMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=RestoreTableFromClusterSnapshot']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=RestoreTableFromClusterSnapshot']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=RestoreTableFromClusterSnapshot']['post']>[0]
      options: Parameters<(typeof client)['#Action=RestoreTableFromClusterSnapshot']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionRestoreTableFromClusterSnapshotMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=RestoreTableFromClusterSnapshot'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionRestoreTableFromClusterSnapshot<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=RestoreTableFromClusterSnapshot']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=RestoreTableFromClusterSnapshot']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=RestoreTableFromClusterSnapshot']['post']>[0]
          options: Parameters<(typeof client)['#Action=RestoreTableFromClusterSnapshot']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionRestoreTableFromClusterSnapshotMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionResumeClusterQueryKey(
  options: Parameters<(typeof client)['#Action=ResumeCluster']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ResumeCluster', '/#Action=ResumeCluster', keyArgs] as const
}

export function getActionResumeClusterQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ResumeCluster']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ResumeCluster']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=ResumeCluster']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ResumeCluster']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionResumeClusterQueryKey>
  >({
    queryKey: getActionResumeClusterQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=ResumeCluster'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionResumeCluster<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ResumeCluster']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ResumeCluster']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ResumeCluster']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionResumeClusterQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ResumeCluster']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionResumeClusterQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionResumeCluster<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ResumeCluster']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ResumeCluster']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ResumeCluster']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionResumeClusterQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ResumeCluster']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionResumeClusterQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionResumeClusterMutationKey() {
  return ['#Action=ResumeCluster', '/#Action=ResumeCluster', 'POST'] as const
}

export function getPostActionResumeClusterMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ResumeCluster']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ResumeCluster']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ResumeCluster']['post']>[0]
      options: Parameters<(typeof client)['#Action=ResumeCluster']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionResumeClusterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ResumeCluster'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionResumeCluster<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ResumeCluster']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ResumeCluster']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=ResumeCluster']['post']>[0]
          options: Parameters<(typeof client)['#Action=ResumeCluster']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionResumeClusterMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionRevokeClusterSecurityGroupIngressQueryKey(
  options: Parameters<(typeof client)['#Action=RevokeClusterSecurityGroupIngress']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=RevokeClusterSecurityGroupIngress',
    '/#Action=RevokeClusterSecurityGroupIngress',
    keyArgs,
  ] as const
}

export function getActionRevokeClusterSecurityGroupIngressQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=RevokeClusterSecurityGroupIngress']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=RevokeClusterSecurityGroupIngress']['get']>
    >['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=RevokeClusterSecurityGroupIngress']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=RevokeClusterSecurityGroupIngress']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionRevokeClusterSecurityGroupIngressQueryKey>
  >({
    queryKey: getActionRevokeClusterSecurityGroupIngressQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=RevokeClusterSecurityGroupIngress'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionRevokeClusterSecurityGroupIngress<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=RevokeClusterSecurityGroupIngress']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=RevokeClusterSecurityGroupIngress']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=RevokeClusterSecurityGroupIngress']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionRevokeClusterSecurityGroupIngressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=RevokeClusterSecurityGroupIngress']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionRevokeClusterSecurityGroupIngressQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionRevokeClusterSecurityGroupIngress<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=RevokeClusterSecurityGroupIngress']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=RevokeClusterSecurityGroupIngress']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=RevokeClusterSecurityGroupIngress']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionRevokeClusterSecurityGroupIngressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=RevokeClusterSecurityGroupIngress']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionRevokeClusterSecurityGroupIngressQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionRevokeClusterSecurityGroupIngressMutationKey() {
  return [
    '#Action=RevokeClusterSecurityGroupIngress',
    '/#Action=RevokeClusterSecurityGroupIngress',
    'POST',
  ] as const
}

export function getPostActionRevokeClusterSecurityGroupIngressMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=RevokeClusterSecurityGroupIngress']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=RevokeClusterSecurityGroupIngress']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=RevokeClusterSecurityGroupIngress']['post']>[0]
      options: Parameters<(typeof client)['#Action=RevokeClusterSecurityGroupIngress']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionRevokeClusterSecurityGroupIngressMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=RevokeClusterSecurityGroupIngress'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionRevokeClusterSecurityGroupIngress<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=RevokeClusterSecurityGroupIngress']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=RevokeClusterSecurityGroupIngress']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=RevokeClusterSecurityGroupIngress']['post']>[0]
          options: Parameters<
            (typeof client)['#Action=RevokeClusterSecurityGroupIngress']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionRevokeClusterSecurityGroupIngressMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionRevokeEndpointAccessQueryKey(
  options: Parameters<(typeof client)['#Action=RevokeEndpointAccess']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=RevokeEndpointAccess', '/#Action=RevokeEndpointAccess', keyArgs] as const
}

export function getActionRevokeEndpointAccessQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=RevokeEndpointAccess']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RevokeEndpointAccess']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=RevokeEndpointAccess']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=RevokeEndpointAccess']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionRevokeEndpointAccessQueryKey>
  >({
    queryKey: getActionRevokeEndpointAccessQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=RevokeEndpointAccess'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionRevokeEndpointAccess<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=RevokeEndpointAccess']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RevokeEndpointAccess']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=RevokeEndpointAccess']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionRevokeEndpointAccessQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=RevokeEndpointAccess']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionRevokeEndpointAccessQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionRevokeEndpointAccess<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=RevokeEndpointAccess']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RevokeEndpointAccess']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=RevokeEndpointAccess']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionRevokeEndpointAccessQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=RevokeEndpointAccess']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionRevokeEndpointAccessQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionRevokeEndpointAccessMutationKey() {
  return ['#Action=RevokeEndpointAccess', '/#Action=RevokeEndpointAccess', 'POST'] as const
}

export function getPostActionRevokeEndpointAccessMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RevokeEndpointAccess']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=RevokeEndpointAccess']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=RevokeEndpointAccess']['post']>[0]
      options: Parameters<(typeof client)['#Action=RevokeEndpointAccess']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionRevokeEndpointAccessMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=RevokeEndpointAccess'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionRevokeEndpointAccess<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RevokeEndpointAccess']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=RevokeEndpointAccess']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=RevokeEndpointAccess']['post']>[0]
          options: Parameters<(typeof client)['#Action=RevokeEndpointAccess']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionRevokeEndpointAccessMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionRevokeSnapshotAccessQueryKey(
  options: Parameters<(typeof client)['#Action=RevokeSnapshotAccess']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=RevokeSnapshotAccess', '/#Action=RevokeSnapshotAccess', keyArgs] as const
}

export function getActionRevokeSnapshotAccessQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=RevokeSnapshotAccess']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RevokeSnapshotAccess']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=RevokeSnapshotAccess']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=RevokeSnapshotAccess']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionRevokeSnapshotAccessQueryKey>
  >({
    queryKey: getActionRevokeSnapshotAccessQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=RevokeSnapshotAccess'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionRevokeSnapshotAccess<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=RevokeSnapshotAccess']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RevokeSnapshotAccess']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=RevokeSnapshotAccess']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionRevokeSnapshotAccessQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=RevokeSnapshotAccess']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionRevokeSnapshotAccessQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionRevokeSnapshotAccess<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=RevokeSnapshotAccess']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RevokeSnapshotAccess']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=RevokeSnapshotAccess']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionRevokeSnapshotAccessQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=RevokeSnapshotAccess']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionRevokeSnapshotAccessQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionRevokeSnapshotAccessMutationKey() {
  return ['#Action=RevokeSnapshotAccess', '/#Action=RevokeSnapshotAccess', 'POST'] as const
}

export function getPostActionRevokeSnapshotAccessMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RevokeSnapshotAccess']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=RevokeSnapshotAccess']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=RevokeSnapshotAccess']['post']>[0]
      options: Parameters<(typeof client)['#Action=RevokeSnapshotAccess']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionRevokeSnapshotAccessMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=RevokeSnapshotAccess'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionRevokeSnapshotAccess<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RevokeSnapshotAccess']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=RevokeSnapshotAccess']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=RevokeSnapshotAccess']['post']>[0]
          options: Parameters<(typeof client)['#Action=RevokeSnapshotAccess']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionRevokeSnapshotAccessMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionRotateEncryptionKeyQueryKey(
  options: Parameters<(typeof client)['#Action=RotateEncryptionKey']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=RotateEncryptionKey', '/#Action=RotateEncryptionKey', keyArgs] as const
}

export function getActionRotateEncryptionKeyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=RotateEncryptionKey']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RotateEncryptionKey']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=RotateEncryptionKey']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=RotateEncryptionKey']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionRotateEncryptionKeyQueryKey>
  >({
    queryKey: getActionRotateEncryptionKeyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=RotateEncryptionKey'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionRotateEncryptionKey<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=RotateEncryptionKey']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RotateEncryptionKey']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=RotateEncryptionKey']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionRotateEncryptionKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=RotateEncryptionKey']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionRotateEncryptionKeyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionRotateEncryptionKey<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=RotateEncryptionKey']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RotateEncryptionKey']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=RotateEncryptionKey']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionRotateEncryptionKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=RotateEncryptionKey']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionRotateEncryptionKeyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionRotateEncryptionKeyMutationKey() {
  return ['#Action=RotateEncryptionKey', '/#Action=RotateEncryptionKey', 'POST'] as const
}

export function getPostActionRotateEncryptionKeyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RotateEncryptionKey']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=RotateEncryptionKey']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=RotateEncryptionKey']['post']>[0]
      options: Parameters<(typeof client)['#Action=RotateEncryptionKey']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionRotateEncryptionKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=RotateEncryptionKey'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionRotateEncryptionKey<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RotateEncryptionKey']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=RotateEncryptionKey']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=RotateEncryptionKey']['post']>[0]
          options: Parameters<(typeof client)['#Action=RotateEncryptionKey']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionRotateEncryptionKeyMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionUpdatePartnerStatusQueryKey(
  options: Parameters<(typeof client)['#Action=UpdatePartnerStatus']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=UpdatePartnerStatus', '/#Action=UpdatePartnerStatus', keyArgs] as const
}

export function getActionUpdatePartnerStatusQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UpdatePartnerStatus']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdatePartnerStatus']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=UpdatePartnerStatus']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=UpdatePartnerStatus']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionUpdatePartnerStatusQueryKey>
  >({
    queryKey: getActionUpdatePartnerStatusQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=UpdatePartnerStatus'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionUpdatePartnerStatus<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UpdatePartnerStatus']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdatePartnerStatus']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=UpdatePartnerStatus']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionUpdatePartnerStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=UpdatePartnerStatus']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionUpdatePartnerStatusQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionUpdatePartnerStatus<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UpdatePartnerStatus']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdatePartnerStatus']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=UpdatePartnerStatus']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionUpdatePartnerStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=UpdatePartnerStatus']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionUpdatePartnerStatusQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionUpdatePartnerStatusMutationKey() {
  return ['#Action=UpdatePartnerStatus', '/#Action=UpdatePartnerStatus', 'POST'] as const
}

export function getPostActionUpdatePartnerStatusMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdatePartnerStatus']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=UpdatePartnerStatus']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=UpdatePartnerStatus']['post']>[0]
      options: Parameters<(typeof client)['#Action=UpdatePartnerStatus']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionUpdatePartnerStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=UpdatePartnerStatus'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionUpdatePartnerStatus<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdatePartnerStatus']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=UpdatePartnerStatus']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=UpdatePartnerStatus']['post']>[0]
          options: Parameters<(typeof client)['#Action=UpdatePartnerStatus']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionUpdatePartnerStatusMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
