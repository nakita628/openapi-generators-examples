import { injectMutation, mutationOptions } from '@tanstack/angular-query'
import type { CreateMutationOptions } from '@tanstack/angular-query'
import { client } from '../lib'

export function getXAmzTargetStarlingDoveServiceBatchGetAggregateResourceConfigKey() {
  return ['#X-Amz-Target=StarlingDoveService.BatchGetAggregateResourceConfig'] as const
}

export function getXAmzTargetStarlingDoveServiceBatchGetResourceConfigKey() {
  return ['#X-Amz-Target=StarlingDoveService.BatchGetResourceConfig'] as const
}

export function getXAmzTargetStarlingDoveServiceDeleteAggregationAuthorizationKey() {
  return ['#X-Amz-Target=StarlingDoveService.DeleteAggregationAuthorization'] as const
}

export function getXAmzTargetStarlingDoveServiceDeleteConfigRuleKey() {
  return ['#X-Amz-Target=StarlingDoveService.DeleteConfigRule'] as const
}

export function getXAmzTargetStarlingDoveServiceDeleteConfigurationAggregatorKey() {
  return ['#X-Amz-Target=StarlingDoveService.DeleteConfigurationAggregator'] as const
}

export function getXAmzTargetStarlingDoveServiceDeleteConfigurationRecorderKey() {
  return ['#X-Amz-Target=StarlingDoveService.DeleteConfigurationRecorder'] as const
}

export function getXAmzTargetStarlingDoveServiceDeleteConformancePackKey() {
  return ['#X-Amz-Target=StarlingDoveService.DeleteConformancePack'] as const
}

export function getXAmzTargetStarlingDoveServiceDeleteDeliveryChannelKey() {
  return ['#X-Amz-Target=StarlingDoveService.DeleteDeliveryChannel'] as const
}

export function getXAmzTargetStarlingDoveServiceDeleteEvaluationResultsKey() {
  return ['#X-Amz-Target=StarlingDoveService.DeleteEvaluationResults'] as const
}

export function getXAmzTargetStarlingDoveServiceDeleteOrganizationConfigRuleKey() {
  return ['#X-Amz-Target=StarlingDoveService.DeleteOrganizationConfigRule'] as const
}

export function getXAmzTargetStarlingDoveServiceDeleteOrganizationConformancePackKey() {
  return ['#X-Amz-Target=StarlingDoveService.DeleteOrganizationConformancePack'] as const
}

export function getXAmzTargetStarlingDoveServiceDeletePendingAggregationRequestKey() {
  return ['#X-Amz-Target=StarlingDoveService.DeletePendingAggregationRequest'] as const
}

export function getXAmzTargetStarlingDoveServiceDeleteRemediationConfigurationKey() {
  return ['#X-Amz-Target=StarlingDoveService.DeleteRemediationConfiguration'] as const
}

export function getXAmzTargetStarlingDoveServiceDeleteRemediationExceptionsKey() {
  return ['#X-Amz-Target=StarlingDoveService.DeleteRemediationExceptions'] as const
}

export function getXAmzTargetStarlingDoveServiceDeleteResourceConfigKey() {
  return ['#X-Amz-Target=StarlingDoveService.DeleteResourceConfig'] as const
}

export function getXAmzTargetStarlingDoveServiceDeleteRetentionConfigurationKey() {
  return ['#X-Amz-Target=StarlingDoveService.DeleteRetentionConfiguration'] as const
}

export function getXAmzTargetStarlingDoveServiceDeleteStoredQueryKey() {
  return ['#X-Amz-Target=StarlingDoveService.DeleteStoredQuery'] as const
}

export function getXAmzTargetStarlingDoveServiceDeliverConfigSnapshotKey() {
  return ['#X-Amz-Target=StarlingDoveService.DeliverConfigSnapshot'] as const
}

export function getXAmzTargetStarlingDoveServiceDescribeAggregateComplianceByConfigRulesKey() {
  return ['#X-Amz-Target=StarlingDoveService.DescribeAggregateComplianceByConfigRules'] as const
}

export function getXAmzTargetStarlingDoveServiceDescribeAggregateComplianceByConformancePacksKey() {
  return [
    '#X-Amz-Target=StarlingDoveService.DescribeAggregateComplianceByConformancePacks',
  ] as const
}

export function getXAmzTargetStarlingDoveServiceDescribeAggregationAuthorizationsKey() {
  return ['#X-Amz-Target=StarlingDoveService.DescribeAggregationAuthorizations'] as const
}

export function getXAmzTargetStarlingDoveServiceDescribeComplianceByConfigRuleKey() {
  return ['#X-Amz-Target=StarlingDoveService.DescribeComplianceByConfigRule'] as const
}

export function getXAmzTargetStarlingDoveServiceDescribeComplianceByResourceKey() {
  return ['#X-Amz-Target=StarlingDoveService.DescribeComplianceByResource'] as const
}

export function getXAmzTargetStarlingDoveServiceDescribeConfigRuleEvaluationStatusKey() {
  return ['#X-Amz-Target=StarlingDoveService.DescribeConfigRuleEvaluationStatus'] as const
}

export function getXAmzTargetStarlingDoveServiceDescribeConfigRulesKey() {
  return ['#X-Amz-Target=StarlingDoveService.DescribeConfigRules'] as const
}

export function getXAmzTargetStarlingDoveServiceDescribeConfigurationAggregatorSourcesStatusKey() {
  return ['#X-Amz-Target=StarlingDoveService.DescribeConfigurationAggregatorSourcesStatus'] as const
}

export function getXAmzTargetStarlingDoveServiceDescribeConfigurationAggregatorsKey() {
  return ['#X-Amz-Target=StarlingDoveService.DescribeConfigurationAggregators'] as const
}

export function getXAmzTargetStarlingDoveServiceDescribeConfigurationRecorderStatusKey() {
  return ['#X-Amz-Target=StarlingDoveService.DescribeConfigurationRecorderStatus'] as const
}

export function getXAmzTargetStarlingDoveServiceDescribeConfigurationRecordersKey() {
  return ['#X-Amz-Target=StarlingDoveService.DescribeConfigurationRecorders'] as const
}

export function getXAmzTargetStarlingDoveServiceDescribeConformancePackComplianceKey() {
  return ['#X-Amz-Target=StarlingDoveService.DescribeConformancePackCompliance'] as const
}

export function getXAmzTargetStarlingDoveServiceDescribeConformancePackStatusKey() {
  return ['#X-Amz-Target=StarlingDoveService.DescribeConformancePackStatus'] as const
}

export function getXAmzTargetStarlingDoveServiceDescribeConformancePacksKey() {
  return ['#X-Amz-Target=StarlingDoveService.DescribeConformancePacks'] as const
}

export function getXAmzTargetStarlingDoveServiceDescribeDeliveryChannelStatusKey() {
  return ['#X-Amz-Target=StarlingDoveService.DescribeDeliveryChannelStatus'] as const
}

export function getXAmzTargetStarlingDoveServiceDescribeDeliveryChannelsKey() {
  return ['#X-Amz-Target=StarlingDoveService.DescribeDeliveryChannels'] as const
}

export function getXAmzTargetStarlingDoveServiceDescribeOrganizationConfigRuleStatusesKey() {
  return ['#X-Amz-Target=StarlingDoveService.DescribeOrganizationConfigRuleStatuses'] as const
}

export function getXAmzTargetStarlingDoveServiceDescribeOrganizationConfigRulesKey() {
  return ['#X-Amz-Target=StarlingDoveService.DescribeOrganizationConfigRules'] as const
}

export function getXAmzTargetStarlingDoveServiceDescribeOrganizationConformancePackStatusesKey() {
  return ['#X-Amz-Target=StarlingDoveService.DescribeOrganizationConformancePackStatuses'] as const
}

export function getXAmzTargetStarlingDoveServiceDescribeOrganizationConformancePacksKey() {
  return ['#X-Amz-Target=StarlingDoveService.DescribeOrganizationConformancePacks'] as const
}

export function getXAmzTargetStarlingDoveServiceDescribePendingAggregationRequestsKey() {
  return ['#X-Amz-Target=StarlingDoveService.DescribePendingAggregationRequests'] as const
}

export function getXAmzTargetStarlingDoveServiceDescribeRemediationConfigurationsKey() {
  return ['#X-Amz-Target=StarlingDoveService.DescribeRemediationConfigurations'] as const
}

export function getXAmzTargetStarlingDoveServiceDescribeRemediationExceptionsKey() {
  return ['#X-Amz-Target=StarlingDoveService.DescribeRemediationExceptions'] as const
}

export function getXAmzTargetStarlingDoveServiceDescribeRemediationExecutionStatusKey() {
  return ['#X-Amz-Target=StarlingDoveService.DescribeRemediationExecutionStatus'] as const
}

export function getXAmzTargetStarlingDoveServiceDescribeRetentionConfigurationsKey() {
  return ['#X-Amz-Target=StarlingDoveService.DescribeRetentionConfigurations'] as const
}

export function getXAmzTargetStarlingDoveServiceGetAggregateComplianceDetailsByConfigRuleKey() {
  return ['#X-Amz-Target=StarlingDoveService.GetAggregateComplianceDetailsByConfigRule'] as const
}

export function getXAmzTargetStarlingDoveServiceGetAggregateConfigRuleComplianceSummaryKey() {
  return ['#X-Amz-Target=StarlingDoveService.GetAggregateConfigRuleComplianceSummary'] as const
}

export function getXAmzTargetStarlingDoveServiceGetAggregateConformancePackComplianceSummaryKey() {
  return ['#X-Amz-Target=StarlingDoveService.GetAggregateConformancePackComplianceSummary'] as const
}

export function getXAmzTargetStarlingDoveServiceGetAggregateDiscoveredResourceCountsKey() {
  return ['#X-Amz-Target=StarlingDoveService.GetAggregateDiscoveredResourceCounts'] as const
}

export function getXAmzTargetStarlingDoveServiceGetAggregateResourceConfigKey() {
  return ['#X-Amz-Target=StarlingDoveService.GetAggregateResourceConfig'] as const
}

export function getXAmzTargetStarlingDoveServiceGetComplianceDetailsByConfigRuleKey() {
  return ['#X-Amz-Target=StarlingDoveService.GetComplianceDetailsByConfigRule'] as const
}

export function getXAmzTargetStarlingDoveServiceGetComplianceDetailsByResourceKey() {
  return ['#X-Amz-Target=StarlingDoveService.GetComplianceDetailsByResource'] as const
}

export function getXAmzTargetStarlingDoveServiceGetComplianceSummaryByConfigRuleKey() {
  return ['#X-Amz-Target=StarlingDoveService.GetComplianceSummaryByConfigRule'] as const
}

export function getXAmzTargetStarlingDoveServiceGetComplianceSummaryByResourceTypeKey() {
  return ['#X-Amz-Target=StarlingDoveService.GetComplianceSummaryByResourceType'] as const
}

export function getXAmzTargetStarlingDoveServiceGetConformancePackComplianceDetailsKey() {
  return ['#X-Amz-Target=StarlingDoveService.GetConformancePackComplianceDetails'] as const
}

export function getXAmzTargetStarlingDoveServiceGetConformancePackComplianceSummaryKey() {
  return ['#X-Amz-Target=StarlingDoveService.GetConformancePackComplianceSummary'] as const
}

export function getXAmzTargetStarlingDoveServiceGetCustomRulePolicyKey() {
  return ['#X-Amz-Target=StarlingDoveService.GetCustomRulePolicy'] as const
}

export function getXAmzTargetStarlingDoveServiceGetDiscoveredResourceCountsKey() {
  return ['#X-Amz-Target=StarlingDoveService.GetDiscoveredResourceCounts'] as const
}

export function getXAmzTargetStarlingDoveServiceGetOrganizationConfigRuleDetailedStatusKey() {
  return ['#X-Amz-Target=StarlingDoveService.GetOrganizationConfigRuleDetailedStatus'] as const
}

export function getXAmzTargetStarlingDoveServiceGetOrganizationConformancePackDetailedStatusKey() {
  return ['#X-Amz-Target=StarlingDoveService.GetOrganizationConformancePackDetailedStatus'] as const
}

export function getXAmzTargetStarlingDoveServiceGetOrganizationCustomRulePolicyKey() {
  return ['#X-Amz-Target=StarlingDoveService.GetOrganizationCustomRulePolicy'] as const
}

export function getXAmzTargetStarlingDoveServiceGetResourceConfigHistoryKey() {
  return ['#X-Amz-Target=StarlingDoveService.GetResourceConfigHistory'] as const
}

export function getXAmzTargetStarlingDoveServiceGetResourceEvaluationSummaryKey() {
  return ['#X-Amz-Target=StarlingDoveService.GetResourceEvaluationSummary'] as const
}

export function getXAmzTargetStarlingDoveServiceGetStoredQueryKey() {
  return ['#X-Amz-Target=StarlingDoveService.GetStoredQuery'] as const
}

export function getXAmzTargetStarlingDoveServiceListAggregateDiscoveredResourcesKey() {
  return ['#X-Amz-Target=StarlingDoveService.ListAggregateDiscoveredResources'] as const
}

export function getXAmzTargetStarlingDoveServiceListConformancePackComplianceScoresKey() {
  return ['#X-Amz-Target=StarlingDoveService.ListConformancePackComplianceScores'] as const
}

export function getXAmzTargetStarlingDoveServiceListDiscoveredResourcesKey() {
  return ['#X-Amz-Target=StarlingDoveService.ListDiscoveredResources'] as const
}

export function getXAmzTargetStarlingDoveServiceListResourceEvaluationsKey() {
  return ['#X-Amz-Target=StarlingDoveService.ListResourceEvaluations'] as const
}

export function getXAmzTargetStarlingDoveServiceListStoredQueriesKey() {
  return ['#X-Amz-Target=StarlingDoveService.ListStoredQueries'] as const
}

export function getXAmzTargetStarlingDoveServiceListTagsForResourceKey() {
  return ['#X-Amz-Target=StarlingDoveService.ListTagsForResource'] as const
}

export function getXAmzTargetStarlingDoveServicePutAggregationAuthorizationKey() {
  return ['#X-Amz-Target=StarlingDoveService.PutAggregationAuthorization'] as const
}

export function getXAmzTargetStarlingDoveServicePutConfigRuleKey() {
  return ['#X-Amz-Target=StarlingDoveService.PutConfigRule'] as const
}

export function getXAmzTargetStarlingDoveServicePutConfigurationAggregatorKey() {
  return ['#X-Amz-Target=StarlingDoveService.PutConfigurationAggregator'] as const
}

export function getXAmzTargetStarlingDoveServicePutConfigurationRecorderKey() {
  return ['#X-Amz-Target=StarlingDoveService.PutConfigurationRecorder'] as const
}

export function getXAmzTargetStarlingDoveServicePutConformancePackKey() {
  return ['#X-Amz-Target=StarlingDoveService.PutConformancePack'] as const
}

export function getXAmzTargetStarlingDoveServicePutDeliveryChannelKey() {
  return ['#X-Amz-Target=StarlingDoveService.PutDeliveryChannel'] as const
}

export function getXAmzTargetStarlingDoveServicePutEvaluationsKey() {
  return ['#X-Amz-Target=StarlingDoveService.PutEvaluations'] as const
}

export function getXAmzTargetStarlingDoveServicePutExternalEvaluationKey() {
  return ['#X-Amz-Target=StarlingDoveService.PutExternalEvaluation'] as const
}

export function getXAmzTargetStarlingDoveServicePutOrganizationConfigRuleKey() {
  return ['#X-Amz-Target=StarlingDoveService.PutOrganizationConfigRule'] as const
}

export function getXAmzTargetStarlingDoveServicePutOrganizationConformancePackKey() {
  return ['#X-Amz-Target=StarlingDoveService.PutOrganizationConformancePack'] as const
}

export function getXAmzTargetStarlingDoveServicePutRemediationConfigurationsKey() {
  return ['#X-Amz-Target=StarlingDoveService.PutRemediationConfigurations'] as const
}

export function getXAmzTargetStarlingDoveServicePutRemediationExceptionsKey() {
  return ['#X-Amz-Target=StarlingDoveService.PutRemediationExceptions'] as const
}

export function getXAmzTargetStarlingDoveServicePutResourceConfigKey() {
  return ['#X-Amz-Target=StarlingDoveService.PutResourceConfig'] as const
}

export function getXAmzTargetStarlingDoveServicePutRetentionConfigurationKey() {
  return ['#X-Amz-Target=StarlingDoveService.PutRetentionConfiguration'] as const
}

export function getXAmzTargetStarlingDoveServicePutStoredQueryKey() {
  return ['#X-Amz-Target=StarlingDoveService.PutStoredQuery'] as const
}

export function getXAmzTargetStarlingDoveServiceSelectAggregateResourceConfigKey() {
  return ['#X-Amz-Target=StarlingDoveService.SelectAggregateResourceConfig'] as const
}

export function getXAmzTargetStarlingDoveServiceSelectResourceConfigKey() {
  return ['#X-Amz-Target=StarlingDoveService.SelectResourceConfig'] as const
}

export function getXAmzTargetStarlingDoveServiceStartConfigRulesEvaluationKey() {
  return ['#X-Amz-Target=StarlingDoveService.StartConfigRulesEvaluation'] as const
}

export function getXAmzTargetStarlingDoveServiceStartConfigurationRecorderKey() {
  return ['#X-Amz-Target=StarlingDoveService.StartConfigurationRecorder'] as const
}

export function getXAmzTargetStarlingDoveServiceStartRemediationExecutionKey() {
  return ['#X-Amz-Target=StarlingDoveService.StartRemediationExecution'] as const
}

export function getXAmzTargetStarlingDoveServiceStartResourceEvaluationKey() {
  return ['#X-Amz-Target=StarlingDoveService.StartResourceEvaluation'] as const
}

export function getXAmzTargetStarlingDoveServiceStopConfigurationRecorderKey() {
  return ['#X-Amz-Target=StarlingDoveService.StopConfigurationRecorder'] as const
}

export function getXAmzTargetStarlingDoveServiceTagResourceKey() {
  return ['#X-Amz-Target=StarlingDoveService.TagResource'] as const
}

export function getXAmzTargetStarlingDoveServiceUntagResourceKey() {
  return ['#X-Amz-Target=StarlingDoveService.UntagResource'] as const
}

export function getPostXAmzTargetStarlingDoveServiceBatchGetAggregateResourceConfigMutationKey() {
  return [
    '#X-Amz-Target=StarlingDoveService.BatchGetAggregateResourceConfig',
    '/#X-Amz-Target=StarlingDoveService.BatchGetAggregateResourceConfig',
    'POST',
  ] as const
}

export function getPostXAmzTargetStarlingDoveServiceBatchGetAggregateResourceConfigMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.BatchGetAggregateResourceConfig']['post']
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
          (typeof client)['#X-Amz-Target=StarlingDoveService.BatchGetAggregateResourceConfig']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.BatchGetAggregateResourceConfig']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.BatchGetAggregateResourceConfig']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStarlingDoveServiceBatchGetAggregateResourceConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StarlingDoveService.BatchGetAggregateResourceConfig'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostXAmzTargetStarlingDoveServiceBatchGetAggregateResourceConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.BatchGetAggregateResourceConfig']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['#X-Amz-Target=StarlingDoveService.BatchGetAggregateResourceConfig']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.BatchGetAggregateResourceConfig']['post']
          >[0]
          options: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.BatchGetAggregateResourceConfig']['post']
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
      getPostXAmzTargetStarlingDoveServiceBatchGetAggregateResourceConfigMutationOptions<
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

export function getPostXAmzTargetStarlingDoveServiceBatchGetResourceConfigMutationKey() {
  return [
    '#X-Amz-Target=StarlingDoveService.BatchGetResourceConfig',
    '/#X-Amz-Target=StarlingDoveService.BatchGetResourceConfig',
    'POST',
  ] as const
}

export function getPostXAmzTargetStarlingDoveServiceBatchGetResourceConfigMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.BatchGetResourceConfig']['post']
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
          (typeof client)['#X-Amz-Target=StarlingDoveService.BatchGetResourceConfig']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.BatchGetResourceConfig']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.BatchGetResourceConfig']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStarlingDoveServiceBatchGetResourceConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StarlingDoveService.BatchGetResourceConfig'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostXAmzTargetStarlingDoveServiceBatchGetResourceConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.BatchGetResourceConfig']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['#X-Amz-Target=StarlingDoveService.BatchGetResourceConfig']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.BatchGetResourceConfig']['post']
          >[0]
          options: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.BatchGetResourceConfig']['post']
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
      getPostXAmzTargetStarlingDoveServiceBatchGetResourceConfigMutationOptions<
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

export function getPostXAmzTargetStarlingDoveServiceDeleteAggregationAuthorizationMutationKey() {
  return [
    '#X-Amz-Target=StarlingDoveService.DeleteAggregationAuthorization',
    '/#X-Amz-Target=StarlingDoveService.DeleteAggregationAuthorization',
    'POST',
  ] as const
}

export function getPostXAmzTargetStarlingDoveServiceDeleteAggregationAuthorizationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DeleteAggregationAuthorization']['post']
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
          (typeof client)['#X-Amz-Target=StarlingDoveService.DeleteAggregationAuthorization']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DeleteAggregationAuthorization']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DeleteAggregationAuthorization']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStarlingDoveServiceDeleteAggregationAuthorizationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StarlingDoveService.DeleteAggregationAuthorization'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostXAmzTargetStarlingDoveServiceDeleteAggregationAuthorization<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DeleteAggregationAuthorization']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['#X-Amz-Target=StarlingDoveService.DeleteAggregationAuthorization']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.DeleteAggregationAuthorization']['post']
          >[0]
          options: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.DeleteAggregationAuthorization']['post']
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
      getPostXAmzTargetStarlingDoveServiceDeleteAggregationAuthorizationMutationOptions<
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

export function getPostXAmzTargetStarlingDoveServiceDeleteConfigRuleMutationKey() {
  return [
    '#X-Amz-Target=StarlingDoveService.DeleteConfigRule',
    '/#X-Amz-Target=StarlingDoveService.DeleteConfigRule',
    'POST',
  ] as const
}

export function getPostXAmzTargetStarlingDoveServiceDeleteConfigRuleMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=StarlingDoveService.DeleteConfigRule']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=StarlingDoveService.DeleteConfigRule']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DeleteConfigRule']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DeleteConfigRule']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStarlingDoveServiceDeleteConfigRuleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StarlingDoveService.DeleteConfigRule'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostXAmzTargetStarlingDoveServiceDeleteConfigRule<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=StarlingDoveService.DeleteConfigRule']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['#X-Amz-Target=StarlingDoveService.DeleteConfigRule']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.DeleteConfigRule']['post']
          >[0]
          options: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.DeleteConfigRule']['post']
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
    const mutationDefaults = getPostXAmzTargetStarlingDoveServiceDeleteConfigRuleMutationOptions<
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

export function getPostXAmzTargetStarlingDoveServiceDeleteConfigurationAggregatorMutationKey() {
  return [
    '#X-Amz-Target=StarlingDoveService.DeleteConfigurationAggregator',
    '/#X-Amz-Target=StarlingDoveService.DeleteConfigurationAggregator',
    'POST',
  ] as const
}

export function getPostXAmzTargetStarlingDoveServiceDeleteConfigurationAggregatorMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DeleteConfigurationAggregator']['post']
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
          (typeof client)['#X-Amz-Target=StarlingDoveService.DeleteConfigurationAggregator']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DeleteConfigurationAggregator']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DeleteConfigurationAggregator']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStarlingDoveServiceDeleteConfigurationAggregatorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StarlingDoveService.DeleteConfigurationAggregator'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostXAmzTargetStarlingDoveServiceDeleteConfigurationAggregator<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DeleteConfigurationAggregator']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['#X-Amz-Target=StarlingDoveService.DeleteConfigurationAggregator']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.DeleteConfigurationAggregator']['post']
          >[0]
          options: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.DeleteConfigurationAggregator']['post']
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
      getPostXAmzTargetStarlingDoveServiceDeleteConfigurationAggregatorMutationOptions<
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

export function getPostXAmzTargetStarlingDoveServiceDeleteConfigurationRecorderMutationKey() {
  return [
    '#X-Amz-Target=StarlingDoveService.DeleteConfigurationRecorder',
    '/#X-Amz-Target=StarlingDoveService.DeleteConfigurationRecorder',
    'POST',
  ] as const
}

export function getPostXAmzTargetStarlingDoveServiceDeleteConfigurationRecorderMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DeleteConfigurationRecorder']['post']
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
          (typeof client)['#X-Amz-Target=StarlingDoveService.DeleteConfigurationRecorder']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DeleteConfigurationRecorder']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DeleteConfigurationRecorder']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStarlingDoveServiceDeleteConfigurationRecorderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StarlingDoveService.DeleteConfigurationRecorder'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostXAmzTargetStarlingDoveServiceDeleteConfigurationRecorder<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DeleteConfigurationRecorder']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['#X-Amz-Target=StarlingDoveService.DeleteConfigurationRecorder']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.DeleteConfigurationRecorder']['post']
          >[0]
          options: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.DeleteConfigurationRecorder']['post']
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
      getPostXAmzTargetStarlingDoveServiceDeleteConfigurationRecorderMutationOptions<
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

export function getPostXAmzTargetStarlingDoveServiceDeleteConformancePackMutationKey() {
  return [
    '#X-Amz-Target=StarlingDoveService.DeleteConformancePack',
    '/#X-Amz-Target=StarlingDoveService.DeleteConformancePack',
    'POST',
  ] as const
}

export function getPostXAmzTargetStarlingDoveServiceDeleteConformancePackMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=StarlingDoveService.DeleteConformancePack']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=StarlingDoveService.DeleteConformancePack']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DeleteConformancePack']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DeleteConformancePack']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStarlingDoveServiceDeleteConformancePackMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StarlingDoveService.DeleteConformancePack'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostXAmzTargetStarlingDoveServiceDeleteConformancePack<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=StarlingDoveService.DeleteConformancePack']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['#X-Amz-Target=StarlingDoveService.DeleteConformancePack']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.DeleteConformancePack']['post']
          >[0]
          options: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.DeleteConformancePack']['post']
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
      getPostXAmzTargetStarlingDoveServiceDeleteConformancePackMutationOptions<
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

export function getPostXAmzTargetStarlingDoveServiceDeleteDeliveryChannelMutationKey() {
  return [
    '#X-Amz-Target=StarlingDoveService.DeleteDeliveryChannel',
    '/#X-Amz-Target=StarlingDoveService.DeleteDeliveryChannel',
    'POST',
  ] as const
}

export function getPostXAmzTargetStarlingDoveServiceDeleteDeliveryChannelMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=StarlingDoveService.DeleteDeliveryChannel']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=StarlingDoveService.DeleteDeliveryChannel']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DeleteDeliveryChannel']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DeleteDeliveryChannel']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStarlingDoveServiceDeleteDeliveryChannelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StarlingDoveService.DeleteDeliveryChannel'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostXAmzTargetStarlingDoveServiceDeleteDeliveryChannel<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=StarlingDoveService.DeleteDeliveryChannel']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['#X-Amz-Target=StarlingDoveService.DeleteDeliveryChannel']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.DeleteDeliveryChannel']['post']
          >[0]
          options: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.DeleteDeliveryChannel']['post']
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
      getPostXAmzTargetStarlingDoveServiceDeleteDeliveryChannelMutationOptions<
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

export function getPostXAmzTargetStarlingDoveServiceDeleteEvaluationResultsMutationKey() {
  return [
    '#X-Amz-Target=StarlingDoveService.DeleteEvaluationResults',
    '/#X-Amz-Target=StarlingDoveService.DeleteEvaluationResults',
    'POST',
  ] as const
}

export function getPostXAmzTargetStarlingDoveServiceDeleteEvaluationResultsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DeleteEvaluationResults']['post']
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
          (typeof client)['#X-Amz-Target=StarlingDoveService.DeleteEvaluationResults']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DeleteEvaluationResults']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DeleteEvaluationResults']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStarlingDoveServiceDeleteEvaluationResultsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StarlingDoveService.DeleteEvaluationResults'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostXAmzTargetStarlingDoveServiceDeleteEvaluationResults<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DeleteEvaluationResults']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['#X-Amz-Target=StarlingDoveService.DeleteEvaluationResults']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.DeleteEvaluationResults']['post']
          >[0]
          options: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.DeleteEvaluationResults']['post']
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
      getPostXAmzTargetStarlingDoveServiceDeleteEvaluationResultsMutationOptions<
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

export function getPostXAmzTargetStarlingDoveServiceDeleteOrganizationConfigRuleMutationKey() {
  return [
    '#X-Amz-Target=StarlingDoveService.DeleteOrganizationConfigRule',
    '/#X-Amz-Target=StarlingDoveService.DeleteOrganizationConfigRule',
    'POST',
  ] as const
}

export function getPostXAmzTargetStarlingDoveServiceDeleteOrganizationConfigRuleMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DeleteOrganizationConfigRule']['post']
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
          (typeof client)['#X-Amz-Target=StarlingDoveService.DeleteOrganizationConfigRule']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DeleteOrganizationConfigRule']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DeleteOrganizationConfigRule']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStarlingDoveServiceDeleteOrganizationConfigRuleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StarlingDoveService.DeleteOrganizationConfigRule'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostXAmzTargetStarlingDoveServiceDeleteOrganizationConfigRule<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DeleteOrganizationConfigRule']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['#X-Amz-Target=StarlingDoveService.DeleteOrganizationConfigRule']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.DeleteOrganizationConfigRule']['post']
          >[0]
          options: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.DeleteOrganizationConfigRule']['post']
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
      getPostXAmzTargetStarlingDoveServiceDeleteOrganizationConfigRuleMutationOptions<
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

export function getPostXAmzTargetStarlingDoveServiceDeleteOrganizationConformancePackMutationKey() {
  return [
    '#X-Amz-Target=StarlingDoveService.DeleteOrganizationConformancePack',
    '/#X-Amz-Target=StarlingDoveService.DeleteOrganizationConformancePack',
    'POST',
  ] as const
}

export function getPostXAmzTargetStarlingDoveServiceDeleteOrganizationConformancePackMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DeleteOrganizationConformancePack']['post']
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
          (typeof client)['#X-Amz-Target=StarlingDoveService.DeleteOrganizationConformancePack']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DeleteOrganizationConformancePack']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DeleteOrganizationConformancePack']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStarlingDoveServiceDeleteOrganizationConformancePackMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StarlingDoveService.DeleteOrganizationConformancePack'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostXAmzTargetStarlingDoveServiceDeleteOrganizationConformancePack<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DeleteOrganizationConformancePack']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['#X-Amz-Target=StarlingDoveService.DeleteOrganizationConformancePack']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.DeleteOrganizationConformancePack']['post']
          >[0]
          options: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.DeleteOrganizationConformancePack']['post']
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
      getPostXAmzTargetStarlingDoveServiceDeleteOrganizationConformancePackMutationOptions<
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

export function getPostXAmzTargetStarlingDoveServiceDeletePendingAggregationRequestMutationKey() {
  return [
    '#X-Amz-Target=StarlingDoveService.DeletePendingAggregationRequest',
    '/#X-Amz-Target=StarlingDoveService.DeletePendingAggregationRequest',
    'POST',
  ] as const
}

export function getPostXAmzTargetStarlingDoveServiceDeletePendingAggregationRequestMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DeletePendingAggregationRequest']['post']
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
          (typeof client)['#X-Amz-Target=StarlingDoveService.DeletePendingAggregationRequest']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DeletePendingAggregationRequest']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DeletePendingAggregationRequest']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStarlingDoveServiceDeletePendingAggregationRequestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StarlingDoveService.DeletePendingAggregationRequest'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostXAmzTargetStarlingDoveServiceDeletePendingAggregationRequest<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DeletePendingAggregationRequest']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['#X-Amz-Target=StarlingDoveService.DeletePendingAggregationRequest']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.DeletePendingAggregationRequest']['post']
          >[0]
          options: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.DeletePendingAggregationRequest']['post']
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
      getPostXAmzTargetStarlingDoveServiceDeletePendingAggregationRequestMutationOptions<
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

export function getPostXAmzTargetStarlingDoveServiceDeleteRemediationConfigurationMutationKey() {
  return [
    '#X-Amz-Target=StarlingDoveService.DeleteRemediationConfiguration',
    '/#X-Amz-Target=StarlingDoveService.DeleteRemediationConfiguration',
    'POST',
  ] as const
}

export function getPostXAmzTargetStarlingDoveServiceDeleteRemediationConfigurationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DeleteRemediationConfiguration']['post']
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
          (typeof client)['#X-Amz-Target=StarlingDoveService.DeleteRemediationConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DeleteRemediationConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DeleteRemediationConfiguration']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStarlingDoveServiceDeleteRemediationConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StarlingDoveService.DeleteRemediationConfiguration'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostXAmzTargetStarlingDoveServiceDeleteRemediationConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DeleteRemediationConfiguration']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['#X-Amz-Target=StarlingDoveService.DeleteRemediationConfiguration']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.DeleteRemediationConfiguration']['post']
          >[0]
          options: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.DeleteRemediationConfiguration']['post']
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
      getPostXAmzTargetStarlingDoveServiceDeleteRemediationConfigurationMutationOptions<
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

export function getPostXAmzTargetStarlingDoveServiceDeleteRemediationExceptionsMutationKey() {
  return [
    '#X-Amz-Target=StarlingDoveService.DeleteRemediationExceptions',
    '/#X-Amz-Target=StarlingDoveService.DeleteRemediationExceptions',
    'POST',
  ] as const
}

export function getPostXAmzTargetStarlingDoveServiceDeleteRemediationExceptionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DeleteRemediationExceptions']['post']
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
          (typeof client)['#X-Amz-Target=StarlingDoveService.DeleteRemediationExceptions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DeleteRemediationExceptions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DeleteRemediationExceptions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStarlingDoveServiceDeleteRemediationExceptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StarlingDoveService.DeleteRemediationExceptions'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostXAmzTargetStarlingDoveServiceDeleteRemediationExceptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DeleteRemediationExceptions']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['#X-Amz-Target=StarlingDoveService.DeleteRemediationExceptions']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.DeleteRemediationExceptions']['post']
          >[0]
          options: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.DeleteRemediationExceptions']['post']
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
      getPostXAmzTargetStarlingDoveServiceDeleteRemediationExceptionsMutationOptions<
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

export function getPostXAmzTargetStarlingDoveServiceDeleteResourceConfigMutationKey() {
  return [
    '#X-Amz-Target=StarlingDoveService.DeleteResourceConfig',
    '/#X-Amz-Target=StarlingDoveService.DeleteResourceConfig',
    'POST',
  ] as const
}

export function getPostXAmzTargetStarlingDoveServiceDeleteResourceConfigMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=StarlingDoveService.DeleteResourceConfig']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=StarlingDoveService.DeleteResourceConfig']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DeleteResourceConfig']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DeleteResourceConfig']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStarlingDoveServiceDeleteResourceConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StarlingDoveService.DeleteResourceConfig'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostXAmzTargetStarlingDoveServiceDeleteResourceConfig<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=StarlingDoveService.DeleteResourceConfig']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['#X-Amz-Target=StarlingDoveService.DeleteResourceConfig']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.DeleteResourceConfig']['post']
          >[0]
          options: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.DeleteResourceConfig']['post']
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
      getPostXAmzTargetStarlingDoveServiceDeleteResourceConfigMutationOptions<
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

export function getPostXAmzTargetStarlingDoveServiceDeleteRetentionConfigurationMutationKey() {
  return [
    '#X-Amz-Target=StarlingDoveService.DeleteRetentionConfiguration',
    '/#X-Amz-Target=StarlingDoveService.DeleteRetentionConfiguration',
    'POST',
  ] as const
}

export function getPostXAmzTargetStarlingDoveServiceDeleteRetentionConfigurationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DeleteRetentionConfiguration']['post']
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
          (typeof client)['#X-Amz-Target=StarlingDoveService.DeleteRetentionConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DeleteRetentionConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DeleteRetentionConfiguration']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStarlingDoveServiceDeleteRetentionConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StarlingDoveService.DeleteRetentionConfiguration'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostXAmzTargetStarlingDoveServiceDeleteRetentionConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DeleteRetentionConfiguration']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['#X-Amz-Target=StarlingDoveService.DeleteRetentionConfiguration']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.DeleteRetentionConfiguration']['post']
          >[0]
          options: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.DeleteRetentionConfiguration']['post']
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
      getPostXAmzTargetStarlingDoveServiceDeleteRetentionConfigurationMutationOptions<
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

export function getPostXAmzTargetStarlingDoveServiceDeleteStoredQueryMutationKey() {
  return [
    '#X-Amz-Target=StarlingDoveService.DeleteStoredQuery',
    '/#X-Amz-Target=StarlingDoveService.DeleteStoredQuery',
    'POST',
  ] as const
}

export function getPostXAmzTargetStarlingDoveServiceDeleteStoredQueryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=StarlingDoveService.DeleteStoredQuery']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=StarlingDoveService.DeleteStoredQuery']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DeleteStoredQuery']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DeleteStoredQuery']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStarlingDoveServiceDeleteStoredQueryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StarlingDoveService.DeleteStoredQuery'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostXAmzTargetStarlingDoveServiceDeleteStoredQuery<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=StarlingDoveService.DeleteStoredQuery']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['#X-Amz-Target=StarlingDoveService.DeleteStoredQuery']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.DeleteStoredQuery']['post']
          >[0]
          options: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.DeleteStoredQuery']['post']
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
    const mutationDefaults = getPostXAmzTargetStarlingDoveServiceDeleteStoredQueryMutationOptions<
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

export function getPostXAmzTargetStarlingDoveServiceDeliverConfigSnapshotMutationKey() {
  return [
    '#X-Amz-Target=StarlingDoveService.DeliverConfigSnapshot',
    '/#X-Amz-Target=StarlingDoveService.DeliverConfigSnapshot',
    'POST',
  ] as const
}

export function getPostXAmzTargetStarlingDoveServiceDeliverConfigSnapshotMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=StarlingDoveService.DeliverConfigSnapshot']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=StarlingDoveService.DeliverConfigSnapshot']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DeliverConfigSnapshot']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DeliverConfigSnapshot']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStarlingDoveServiceDeliverConfigSnapshotMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StarlingDoveService.DeliverConfigSnapshot'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostXAmzTargetStarlingDoveServiceDeliverConfigSnapshot<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=StarlingDoveService.DeliverConfigSnapshot']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['#X-Amz-Target=StarlingDoveService.DeliverConfigSnapshot']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.DeliverConfigSnapshot']['post']
          >[0]
          options: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.DeliverConfigSnapshot']['post']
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
      getPostXAmzTargetStarlingDoveServiceDeliverConfigSnapshotMutationOptions<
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

export function getPostXAmzTargetStarlingDoveServiceDescribeAggregateComplianceByConfigRulesMutationKey() {
  return [
    '#X-Amz-Target=StarlingDoveService.DescribeAggregateComplianceByConfigRules',
    '/#X-Amz-Target=StarlingDoveService.DescribeAggregateComplianceByConfigRules',
    'POST',
  ] as const
}

export function getPostXAmzTargetStarlingDoveServiceDescribeAggregateComplianceByConfigRulesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeAggregateComplianceByConfigRules']['post']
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
          (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeAggregateComplianceByConfigRules']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeAggregateComplianceByConfigRules']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeAggregateComplianceByConfigRules']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetStarlingDoveServiceDescribeAggregateComplianceByConfigRulesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StarlingDoveService.DescribeAggregateComplianceByConfigRules'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostXAmzTargetStarlingDoveServiceDescribeAggregateComplianceByConfigRules<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeAggregateComplianceByConfigRules']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeAggregateComplianceByConfigRules']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeAggregateComplianceByConfigRules']['post']
          >[0]
          options: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeAggregateComplianceByConfigRules']['post']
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
      getPostXAmzTargetStarlingDoveServiceDescribeAggregateComplianceByConfigRulesMutationOptions<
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

export function getPostXAmzTargetStarlingDoveServiceDescribeAggregateComplianceByConformancePacksMutationKey() {
  return [
    '#X-Amz-Target=StarlingDoveService.DescribeAggregateComplianceByConformancePacks',
    '/#X-Amz-Target=StarlingDoveService.DescribeAggregateComplianceByConformancePacks',
    'POST',
  ] as const
}

export function getPostXAmzTargetStarlingDoveServiceDescribeAggregateComplianceByConformancePacksMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeAggregateComplianceByConformancePacks']['post']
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
          (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeAggregateComplianceByConformancePacks']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeAggregateComplianceByConformancePacks']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeAggregateComplianceByConformancePacks']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetStarlingDoveServiceDescribeAggregateComplianceByConformancePacksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StarlingDoveService.DescribeAggregateComplianceByConformancePacks'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostXAmzTargetStarlingDoveServiceDescribeAggregateComplianceByConformancePacks<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeAggregateComplianceByConformancePacks']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeAggregateComplianceByConformancePacks']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeAggregateComplianceByConformancePacks']['post']
          >[0]
          options: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeAggregateComplianceByConformancePacks']['post']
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
      getPostXAmzTargetStarlingDoveServiceDescribeAggregateComplianceByConformancePacksMutationOptions<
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

export function getPostXAmzTargetStarlingDoveServiceDescribeAggregationAuthorizationsMutationKey() {
  return [
    '#X-Amz-Target=StarlingDoveService.DescribeAggregationAuthorizations',
    '/#X-Amz-Target=StarlingDoveService.DescribeAggregationAuthorizations',
    'POST',
  ] as const
}

export function getPostXAmzTargetStarlingDoveServiceDescribeAggregationAuthorizationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeAggregationAuthorizations']['post']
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
          (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeAggregationAuthorizations']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeAggregationAuthorizations']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeAggregationAuthorizations']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStarlingDoveServiceDescribeAggregationAuthorizationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StarlingDoveService.DescribeAggregationAuthorizations'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostXAmzTargetStarlingDoveServiceDescribeAggregationAuthorizations<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeAggregationAuthorizations']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeAggregationAuthorizations']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeAggregationAuthorizations']['post']
          >[0]
          options: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeAggregationAuthorizations']['post']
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
      getPostXAmzTargetStarlingDoveServiceDescribeAggregationAuthorizationsMutationOptions<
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

export function getPostXAmzTargetStarlingDoveServiceDescribeComplianceByConfigRuleMutationKey() {
  return [
    '#X-Amz-Target=StarlingDoveService.DescribeComplianceByConfigRule',
    '/#X-Amz-Target=StarlingDoveService.DescribeComplianceByConfigRule',
    'POST',
  ] as const
}

export function getPostXAmzTargetStarlingDoveServiceDescribeComplianceByConfigRuleMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeComplianceByConfigRule']['post']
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
          (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeComplianceByConfigRule']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeComplianceByConfigRule']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeComplianceByConfigRule']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStarlingDoveServiceDescribeComplianceByConfigRuleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StarlingDoveService.DescribeComplianceByConfigRule'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostXAmzTargetStarlingDoveServiceDescribeComplianceByConfigRule<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeComplianceByConfigRule']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeComplianceByConfigRule']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeComplianceByConfigRule']['post']
          >[0]
          options: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeComplianceByConfigRule']['post']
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
      getPostXAmzTargetStarlingDoveServiceDescribeComplianceByConfigRuleMutationOptions<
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

export function getPostXAmzTargetStarlingDoveServiceDescribeComplianceByResourceMutationKey() {
  return [
    '#X-Amz-Target=StarlingDoveService.DescribeComplianceByResource',
    '/#X-Amz-Target=StarlingDoveService.DescribeComplianceByResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetStarlingDoveServiceDescribeComplianceByResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeComplianceByResource']['post']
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
          (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeComplianceByResource']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeComplianceByResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeComplianceByResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStarlingDoveServiceDescribeComplianceByResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StarlingDoveService.DescribeComplianceByResource'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostXAmzTargetStarlingDoveServiceDescribeComplianceByResource<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeComplianceByResource']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeComplianceByResource']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeComplianceByResource']['post']
          >[0]
          options: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeComplianceByResource']['post']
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
      getPostXAmzTargetStarlingDoveServiceDescribeComplianceByResourceMutationOptions<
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

export function getPostXAmzTargetStarlingDoveServiceDescribeConfigRuleEvaluationStatusMutationKey() {
  return [
    '#X-Amz-Target=StarlingDoveService.DescribeConfigRuleEvaluationStatus',
    '/#X-Amz-Target=StarlingDoveService.DescribeConfigRuleEvaluationStatus',
    'POST',
  ] as const
}

export function getPostXAmzTargetStarlingDoveServiceDescribeConfigRuleEvaluationStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeConfigRuleEvaluationStatus']['post']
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
          (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeConfigRuleEvaluationStatus']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeConfigRuleEvaluationStatus']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeConfigRuleEvaluationStatus']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetStarlingDoveServiceDescribeConfigRuleEvaluationStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StarlingDoveService.DescribeConfigRuleEvaluationStatus'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostXAmzTargetStarlingDoveServiceDescribeConfigRuleEvaluationStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeConfigRuleEvaluationStatus']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeConfigRuleEvaluationStatus']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeConfigRuleEvaluationStatus']['post']
          >[0]
          options: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeConfigRuleEvaluationStatus']['post']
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
      getPostXAmzTargetStarlingDoveServiceDescribeConfigRuleEvaluationStatusMutationOptions<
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

export function getPostXAmzTargetStarlingDoveServiceDescribeConfigRulesMutationKey() {
  return [
    '#X-Amz-Target=StarlingDoveService.DescribeConfigRules',
    '/#X-Amz-Target=StarlingDoveService.DescribeConfigRules',
    'POST',
  ] as const
}

export function getPostXAmzTargetStarlingDoveServiceDescribeConfigRulesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=StarlingDoveService.DescribeConfigRules']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=StarlingDoveService.DescribeConfigRules']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeConfigRules']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeConfigRules']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStarlingDoveServiceDescribeConfigRulesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StarlingDoveService.DescribeConfigRules'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostXAmzTargetStarlingDoveServiceDescribeConfigRules<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=StarlingDoveService.DescribeConfigRules']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeConfigRules']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeConfigRules']['post']
          >[0]
          options: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeConfigRules']['post']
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
    const mutationDefaults = getPostXAmzTargetStarlingDoveServiceDescribeConfigRulesMutationOptions<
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

export function getPostXAmzTargetStarlingDoveServiceDescribeConfigurationAggregatorSourcesStatusMutationKey() {
  return [
    '#X-Amz-Target=StarlingDoveService.DescribeConfigurationAggregatorSourcesStatus',
    '/#X-Amz-Target=StarlingDoveService.DescribeConfigurationAggregatorSourcesStatus',
    'POST',
  ] as const
}

export function getPostXAmzTargetStarlingDoveServiceDescribeConfigurationAggregatorSourcesStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeConfigurationAggregatorSourcesStatus']['post']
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
          (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeConfigurationAggregatorSourcesStatus']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeConfigurationAggregatorSourcesStatus']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeConfigurationAggregatorSourcesStatus']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetStarlingDoveServiceDescribeConfigurationAggregatorSourcesStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StarlingDoveService.DescribeConfigurationAggregatorSourcesStatus'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostXAmzTargetStarlingDoveServiceDescribeConfigurationAggregatorSourcesStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeConfigurationAggregatorSourcesStatus']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeConfigurationAggregatorSourcesStatus']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeConfigurationAggregatorSourcesStatus']['post']
          >[0]
          options: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeConfigurationAggregatorSourcesStatus']['post']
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
      getPostXAmzTargetStarlingDoveServiceDescribeConfigurationAggregatorSourcesStatusMutationOptions<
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

export function getPostXAmzTargetStarlingDoveServiceDescribeConfigurationAggregatorsMutationKey() {
  return [
    '#X-Amz-Target=StarlingDoveService.DescribeConfigurationAggregators',
    '/#X-Amz-Target=StarlingDoveService.DescribeConfigurationAggregators',
    'POST',
  ] as const
}

export function getPostXAmzTargetStarlingDoveServiceDescribeConfigurationAggregatorsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeConfigurationAggregators']['post']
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
          (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeConfigurationAggregators']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeConfigurationAggregators']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeConfigurationAggregators']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStarlingDoveServiceDescribeConfigurationAggregatorsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StarlingDoveService.DescribeConfigurationAggregators'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostXAmzTargetStarlingDoveServiceDescribeConfigurationAggregators<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeConfigurationAggregators']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeConfigurationAggregators']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeConfigurationAggregators']['post']
          >[0]
          options: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeConfigurationAggregators']['post']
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
      getPostXAmzTargetStarlingDoveServiceDescribeConfigurationAggregatorsMutationOptions<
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

export function getPostXAmzTargetStarlingDoveServiceDescribeConfigurationRecorderStatusMutationKey() {
  return [
    '#X-Amz-Target=StarlingDoveService.DescribeConfigurationRecorderStatus',
    '/#X-Amz-Target=StarlingDoveService.DescribeConfigurationRecorderStatus',
    'POST',
  ] as const
}

export function getPostXAmzTargetStarlingDoveServiceDescribeConfigurationRecorderStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeConfigurationRecorderStatus']['post']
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
          (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeConfigurationRecorderStatus']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeConfigurationRecorderStatus']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeConfigurationRecorderStatus']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetStarlingDoveServiceDescribeConfigurationRecorderStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StarlingDoveService.DescribeConfigurationRecorderStatus'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostXAmzTargetStarlingDoveServiceDescribeConfigurationRecorderStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeConfigurationRecorderStatus']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeConfigurationRecorderStatus']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeConfigurationRecorderStatus']['post']
          >[0]
          options: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeConfigurationRecorderStatus']['post']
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
      getPostXAmzTargetStarlingDoveServiceDescribeConfigurationRecorderStatusMutationOptions<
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

export function getPostXAmzTargetStarlingDoveServiceDescribeConfigurationRecordersMutationKey() {
  return [
    '#X-Amz-Target=StarlingDoveService.DescribeConfigurationRecorders',
    '/#X-Amz-Target=StarlingDoveService.DescribeConfigurationRecorders',
    'POST',
  ] as const
}

export function getPostXAmzTargetStarlingDoveServiceDescribeConfigurationRecordersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeConfigurationRecorders']['post']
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
          (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeConfigurationRecorders']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeConfigurationRecorders']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeConfigurationRecorders']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStarlingDoveServiceDescribeConfigurationRecordersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StarlingDoveService.DescribeConfigurationRecorders'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostXAmzTargetStarlingDoveServiceDescribeConfigurationRecorders<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeConfigurationRecorders']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeConfigurationRecorders']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeConfigurationRecorders']['post']
          >[0]
          options: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeConfigurationRecorders']['post']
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
      getPostXAmzTargetStarlingDoveServiceDescribeConfigurationRecordersMutationOptions<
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

export function getPostXAmzTargetStarlingDoveServiceDescribeConformancePackComplianceMutationKey() {
  return [
    '#X-Amz-Target=StarlingDoveService.DescribeConformancePackCompliance',
    '/#X-Amz-Target=StarlingDoveService.DescribeConformancePackCompliance',
    'POST',
  ] as const
}

export function getPostXAmzTargetStarlingDoveServiceDescribeConformancePackComplianceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeConformancePackCompliance']['post']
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
          (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeConformancePackCompliance']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeConformancePackCompliance']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeConformancePackCompliance']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStarlingDoveServiceDescribeConformancePackComplianceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StarlingDoveService.DescribeConformancePackCompliance'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostXAmzTargetStarlingDoveServiceDescribeConformancePackCompliance<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeConformancePackCompliance']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeConformancePackCompliance']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeConformancePackCompliance']['post']
          >[0]
          options: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeConformancePackCompliance']['post']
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
      getPostXAmzTargetStarlingDoveServiceDescribeConformancePackComplianceMutationOptions<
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

export function getPostXAmzTargetStarlingDoveServiceDescribeConformancePackStatusMutationKey() {
  return [
    '#X-Amz-Target=StarlingDoveService.DescribeConformancePackStatus',
    '/#X-Amz-Target=StarlingDoveService.DescribeConformancePackStatus',
    'POST',
  ] as const
}

export function getPostXAmzTargetStarlingDoveServiceDescribeConformancePackStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeConformancePackStatus']['post']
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
          (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeConformancePackStatus']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeConformancePackStatus']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeConformancePackStatus']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStarlingDoveServiceDescribeConformancePackStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StarlingDoveService.DescribeConformancePackStatus'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostXAmzTargetStarlingDoveServiceDescribeConformancePackStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeConformancePackStatus']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeConformancePackStatus']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeConformancePackStatus']['post']
          >[0]
          options: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeConformancePackStatus']['post']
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
      getPostXAmzTargetStarlingDoveServiceDescribeConformancePackStatusMutationOptions<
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

export function getPostXAmzTargetStarlingDoveServiceDescribeConformancePacksMutationKey() {
  return [
    '#X-Amz-Target=StarlingDoveService.DescribeConformancePacks',
    '/#X-Amz-Target=StarlingDoveService.DescribeConformancePacks',
    'POST',
  ] as const
}

export function getPostXAmzTargetStarlingDoveServiceDescribeConformancePacksMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeConformancePacks']['post']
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
          (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeConformancePacks']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeConformancePacks']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeConformancePacks']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStarlingDoveServiceDescribeConformancePacksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StarlingDoveService.DescribeConformancePacks'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostXAmzTargetStarlingDoveServiceDescribeConformancePacks<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeConformancePacks']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeConformancePacks']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeConformancePacks']['post']
          >[0]
          options: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeConformancePacks']['post']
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
      getPostXAmzTargetStarlingDoveServiceDescribeConformancePacksMutationOptions<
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

export function getPostXAmzTargetStarlingDoveServiceDescribeDeliveryChannelStatusMutationKey() {
  return [
    '#X-Amz-Target=StarlingDoveService.DescribeDeliveryChannelStatus',
    '/#X-Amz-Target=StarlingDoveService.DescribeDeliveryChannelStatus',
    'POST',
  ] as const
}

export function getPostXAmzTargetStarlingDoveServiceDescribeDeliveryChannelStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeDeliveryChannelStatus']['post']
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
          (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeDeliveryChannelStatus']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeDeliveryChannelStatus']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeDeliveryChannelStatus']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStarlingDoveServiceDescribeDeliveryChannelStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StarlingDoveService.DescribeDeliveryChannelStatus'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostXAmzTargetStarlingDoveServiceDescribeDeliveryChannelStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeDeliveryChannelStatus']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeDeliveryChannelStatus']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeDeliveryChannelStatus']['post']
          >[0]
          options: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeDeliveryChannelStatus']['post']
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
      getPostXAmzTargetStarlingDoveServiceDescribeDeliveryChannelStatusMutationOptions<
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

export function getPostXAmzTargetStarlingDoveServiceDescribeDeliveryChannelsMutationKey() {
  return [
    '#X-Amz-Target=StarlingDoveService.DescribeDeliveryChannels',
    '/#X-Amz-Target=StarlingDoveService.DescribeDeliveryChannels',
    'POST',
  ] as const
}

export function getPostXAmzTargetStarlingDoveServiceDescribeDeliveryChannelsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeDeliveryChannels']['post']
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
          (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeDeliveryChannels']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeDeliveryChannels']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeDeliveryChannels']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStarlingDoveServiceDescribeDeliveryChannelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StarlingDoveService.DescribeDeliveryChannels'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostXAmzTargetStarlingDoveServiceDescribeDeliveryChannels<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeDeliveryChannels']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeDeliveryChannels']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeDeliveryChannels']['post']
          >[0]
          options: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeDeliveryChannels']['post']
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
      getPostXAmzTargetStarlingDoveServiceDescribeDeliveryChannelsMutationOptions<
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

export function getPostXAmzTargetStarlingDoveServiceDescribeOrganizationConfigRuleStatusesMutationKey() {
  return [
    '#X-Amz-Target=StarlingDoveService.DescribeOrganizationConfigRuleStatuses',
    '/#X-Amz-Target=StarlingDoveService.DescribeOrganizationConfigRuleStatuses',
    'POST',
  ] as const
}

export function getPostXAmzTargetStarlingDoveServiceDescribeOrganizationConfigRuleStatusesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeOrganizationConfigRuleStatuses']['post']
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
          (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeOrganizationConfigRuleStatuses']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeOrganizationConfigRuleStatuses']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeOrganizationConfigRuleStatuses']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetStarlingDoveServiceDescribeOrganizationConfigRuleStatusesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StarlingDoveService.DescribeOrganizationConfigRuleStatuses'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostXAmzTargetStarlingDoveServiceDescribeOrganizationConfigRuleStatuses<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeOrganizationConfigRuleStatuses']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeOrganizationConfigRuleStatuses']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeOrganizationConfigRuleStatuses']['post']
          >[0]
          options: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeOrganizationConfigRuleStatuses']['post']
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
      getPostXAmzTargetStarlingDoveServiceDescribeOrganizationConfigRuleStatusesMutationOptions<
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

export function getPostXAmzTargetStarlingDoveServiceDescribeOrganizationConfigRulesMutationKey() {
  return [
    '#X-Amz-Target=StarlingDoveService.DescribeOrganizationConfigRules',
    '/#X-Amz-Target=StarlingDoveService.DescribeOrganizationConfigRules',
    'POST',
  ] as const
}

export function getPostXAmzTargetStarlingDoveServiceDescribeOrganizationConfigRulesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeOrganizationConfigRules']['post']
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
          (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeOrganizationConfigRules']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeOrganizationConfigRules']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeOrganizationConfigRules']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStarlingDoveServiceDescribeOrganizationConfigRulesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StarlingDoveService.DescribeOrganizationConfigRules'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostXAmzTargetStarlingDoveServiceDescribeOrganizationConfigRules<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeOrganizationConfigRules']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeOrganizationConfigRules']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeOrganizationConfigRules']['post']
          >[0]
          options: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeOrganizationConfigRules']['post']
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
      getPostXAmzTargetStarlingDoveServiceDescribeOrganizationConfigRulesMutationOptions<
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

export function getPostXAmzTargetStarlingDoveServiceDescribeOrganizationConformancePackStatusesMutationKey() {
  return [
    '#X-Amz-Target=StarlingDoveService.DescribeOrganizationConformancePackStatuses',
    '/#X-Amz-Target=StarlingDoveService.DescribeOrganizationConformancePackStatuses',
    'POST',
  ] as const
}

export function getPostXAmzTargetStarlingDoveServiceDescribeOrganizationConformancePackStatusesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeOrganizationConformancePackStatuses']['post']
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
          (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeOrganizationConformancePackStatuses']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeOrganizationConformancePackStatuses']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeOrganizationConformancePackStatuses']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetStarlingDoveServiceDescribeOrganizationConformancePackStatusesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StarlingDoveService.DescribeOrganizationConformancePackStatuses'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostXAmzTargetStarlingDoveServiceDescribeOrganizationConformancePackStatuses<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeOrganizationConformancePackStatuses']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeOrganizationConformancePackStatuses']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeOrganizationConformancePackStatuses']['post']
          >[0]
          options: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeOrganizationConformancePackStatuses']['post']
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
      getPostXAmzTargetStarlingDoveServiceDescribeOrganizationConformancePackStatusesMutationOptions<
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

export function getPostXAmzTargetStarlingDoveServiceDescribeOrganizationConformancePacksMutationKey() {
  return [
    '#X-Amz-Target=StarlingDoveService.DescribeOrganizationConformancePacks',
    '/#X-Amz-Target=StarlingDoveService.DescribeOrganizationConformancePacks',
    'POST',
  ] as const
}

export function getPostXAmzTargetStarlingDoveServiceDescribeOrganizationConformancePacksMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeOrganizationConformancePacks']['post']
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
          (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeOrganizationConformancePacks']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeOrganizationConformancePacks']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeOrganizationConformancePacks']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetStarlingDoveServiceDescribeOrganizationConformancePacksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StarlingDoveService.DescribeOrganizationConformancePacks'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostXAmzTargetStarlingDoveServiceDescribeOrganizationConformancePacks<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeOrganizationConformancePacks']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeOrganizationConformancePacks']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeOrganizationConformancePacks']['post']
          >[0]
          options: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeOrganizationConformancePacks']['post']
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
      getPostXAmzTargetStarlingDoveServiceDescribeOrganizationConformancePacksMutationOptions<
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

export function getPostXAmzTargetStarlingDoveServiceDescribePendingAggregationRequestsMutationKey() {
  return [
    '#X-Amz-Target=StarlingDoveService.DescribePendingAggregationRequests',
    '/#X-Amz-Target=StarlingDoveService.DescribePendingAggregationRequests',
    'POST',
  ] as const
}

export function getPostXAmzTargetStarlingDoveServiceDescribePendingAggregationRequestsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DescribePendingAggregationRequests']['post']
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
          (typeof client)['#X-Amz-Target=StarlingDoveService.DescribePendingAggregationRequests']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DescribePendingAggregationRequests']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DescribePendingAggregationRequests']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetStarlingDoveServiceDescribePendingAggregationRequestsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StarlingDoveService.DescribePendingAggregationRequests'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostXAmzTargetStarlingDoveServiceDescribePendingAggregationRequests<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DescribePendingAggregationRequests']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['#X-Amz-Target=StarlingDoveService.DescribePendingAggregationRequests']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.DescribePendingAggregationRequests']['post']
          >[0]
          options: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.DescribePendingAggregationRequests']['post']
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
      getPostXAmzTargetStarlingDoveServiceDescribePendingAggregationRequestsMutationOptions<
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

export function getPostXAmzTargetStarlingDoveServiceDescribeRemediationConfigurationsMutationKey() {
  return [
    '#X-Amz-Target=StarlingDoveService.DescribeRemediationConfigurations',
    '/#X-Amz-Target=StarlingDoveService.DescribeRemediationConfigurations',
    'POST',
  ] as const
}

export function getPostXAmzTargetStarlingDoveServiceDescribeRemediationConfigurationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeRemediationConfigurations']['post']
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
          (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeRemediationConfigurations']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeRemediationConfigurations']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeRemediationConfigurations']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStarlingDoveServiceDescribeRemediationConfigurationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StarlingDoveService.DescribeRemediationConfigurations'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostXAmzTargetStarlingDoveServiceDescribeRemediationConfigurations<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeRemediationConfigurations']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeRemediationConfigurations']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeRemediationConfigurations']['post']
          >[0]
          options: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeRemediationConfigurations']['post']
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
      getPostXAmzTargetStarlingDoveServiceDescribeRemediationConfigurationsMutationOptions<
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

export function getPostXAmzTargetStarlingDoveServiceDescribeRemediationExceptionsMutationKey() {
  return [
    '#X-Amz-Target=StarlingDoveService.DescribeRemediationExceptions',
    '/#X-Amz-Target=StarlingDoveService.DescribeRemediationExceptions',
    'POST',
  ] as const
}

export function getPostXAmzTargetStarlingDoveServiceDescribeRemediationExceptionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeRemediationExceptions']['post']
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
          (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeRemediationExceptions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeRemediationExceptions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeRemediationExceptions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStarlingDoveServiceDescribeRemediationExceptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StarlingDoveService.DescribeRemediationExceptions'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostXAmzTargetStarlingDoveServiceDescribeRemediationExceptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeRemediationExceptions']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeRemediationExceptions']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeRemediationExceptions']['post']
          >[0]
          options: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeRemediationExceptions']['post']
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
      getPostXAmzTargetStarlingDoveServiceDescribeRemediationExceptionsMutationOptions<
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

export function getPostXAmzTargetStarlingDoveServiceDescribeRemediationExecutionStatusMutationKey() {
  return [
    '#X-Amz-Target=StarlingDoveService.DescribeRemediationExecutionStatus',
    '/#X-Amz-Target=StarlingDoveService.DescribeRemediationExecutionStatus',
    'POST',
  ] as const
}

export function getPostXAmzTargetStarlingDoveServiceDescribeRemediationExecutionStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeRemediationExecutionStatus']['post']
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
          (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeRemediationExecutionStatus']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeRemediationExecutionStatus']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeRemediationExecutionStatus']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetStarlingDoveServiceDescribeRemediationExecutionStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StarlingDoveService.DescribeRemediationExecutionStatus'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostXAmzTargetStarlingDoveServiceDescribeRemediationExecutionStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeRemediationExecutionStatus']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeRemediationExecutionStatus']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeRemediationExecutionStatus']['post']
          >[0]
          options: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeRemediationExecutionStatus']['post']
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
      getPostXAmzTargetStarlingDoveServiceDescribeRemediationExecutionStatusMutationOptions<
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

export function getPostXAmzTargetStarlingDoveServiceDescribeRetentionConfigurationsMutationKey() {
  return [
    '#X-Amz-Target=StarlingDoveService.DescribeRetentionConfigurations',
    '/#X-Amz-Target=StarlingDoveService.DescribeRetentionConfigurations',
    'POST',
  ] as const
}

export function getPostXAmzTargetStarlingDoveServiceDescribeRetentionConfigurationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeRetentionConfigurations']['post']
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
          (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeRetentionConfigurations']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeRetentionConfigurations']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeRetentionConfigurations']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStarlingDoveServiceDescribeRetentionConfigurationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StarlingDoveService.DescribeRetentionConfigurations'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostXAmzTargetStarlingDoveServiceDescribeRetentionConfigurations<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeRetentionConfigurations']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeRetentionConfigurations']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeRetentionConfigurations']['post']
          >[0]
          options: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.DescribeRetentionConfigurations']['post']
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
      getPostXAmzTargetStarlingDoveServiceDescribeRetentionConfigurationsMutationOptions<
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

export function getPostXAmzTargetStarlingDoveServiceGetAggregateComplianceDetailsByConfigRuleMutationKey() {
  return [
    '#X-Amz-Target=StarlingDoveService.GetAggregateComplianceDetailsByConfigRule',
    '/#X-Amz-Target=StarlingDoveService.GetAggregateComplianceDetailsByConfigRule',
    'POST',
  ] as const
}

export function getPostXAmzTargetStarlingDoveServiceGetAggregateComplianceDetailsByConfigRuleMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.GetAggregateComplianceDetailsByConfigRule']['post']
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
          (typeof client)['#X-Amz-Target=StarlingDoveService.GetAggregateComplianceDetailsByConfigRule']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.GetAggregateComplianceDetailsByConfigRule']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.GetAggregateComplianceDetailsByConfigRule']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetStarlingDoveServiceGetAggregateComplianceDetailsByConfigRuleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StarlingDoveService.GetAggregateComplianceDetailsByConfigRule'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostXAmzTargetStarlingDoveServiceGetAggregateComplianceDetailsByConfigRule<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.GetAggregateComplianceDetailsByConfigRule']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['#X-Amz-Target=StarlingDoveService.GetAggregateComplianceDetailsByConfigRule']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.GetAggregateComplianceDetailsByConfigRule']['post']
          >[0]
          options: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.GetAggregateComplianceDetailsByConfigRule']['post']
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
      getPostXAmzTargetStarlingDoveServiceGetAggregateComplianceDetailsByConfigRuleMutationOptions<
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

export function getPostXAmzTargetStarlingDoveServiceGetAggregateConfigRuleComplianceSummaryMutationKey() {
  return [
    '#X-Amz-Target=StarlingDoveService.GetAggregateConfigRuleComplianceSummary',
    '/#X-Amz-Target=StarlingDoveService.GetAggregateConfigRuleComplianceSummary',
    'POST',
  ] as const
}

export function getPostXAmzTargetStarlingDoveServiceGetAggregateConfigRuleComplianceSummaryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.GetAggregateConfigRuleComplianceSummary']['post']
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
          (typeof client)['#X-Amz-Target=StarlingDoveService.GetAggregateConfigRuleComplianceSummary']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.GetAggregateConfigRuleComplianceSummary']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.GetAggregateConfigRuleComplianceSummary']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetStarlingDoveServiceGetAggregateConfigRuleComplianceSummaryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StarlingDoveService.GetAggregateConfigRuleComplianceSummary'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostXAmzTargetStarlingDoveServiceGetAggregateConfigRuleComplianceSummary<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.GetAggregateConfigRuleComplianceSummary']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['#X-Amz-Target=StarlingDoveService.GetAggregateConfigRuleComplianceSummary']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.GetAggregateConfigRuleComplianceSummary']['post']
          >[0]
          options: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.GetAggregateConfigRuleComplianceSummary']['post']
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
      getPostXAmzTargetStarlingDoveServiceGetAggregateConfigRuleComplianceSummaryMutationOptions<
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

export function getPostXAmzTargetStarlingDoveServiceGetAggregateConformancePackComplianceSummaryMutationKey() {
  return [
    '#X-Amz-Target=StarlingDoveService.GetAggregateConformancePackComplianceSummary',
    '/#X-Amz-Target=StarlingDoveService.GetAggregateConformancePackComplianceSummary',
    'POST',
  ] as const
}

export function getPostXAmzTargetStarlingDoveServiceGetAggregateConformancePackComplianceSummaryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.GetAggregateConformancePackComplianceSummary']['post']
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
          (typeof client)['#X-Amz-Target=StarlingDoveService.GetAggregateConformancePackComplianceSummary']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.GetAggregateConformancePackComplianceSummary']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.GetAggregateConformancePackComplianceSummary']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetStarlingDoveServiceGetAggregateConformancePackComplianceSummaryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StarlingDoveService.GetAggregateConformancePackComplianceSummary'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostXAmzTargetStarlingDoveServiceGetAggregateConformancePackComplianceSummary<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.GetAggregateConformancePackComplianceSummary']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['#X-Amz-Target=StarlingDoveService.GetAggregateConformancePackComplianceSummary']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.GetAggregateConformancePackComplianceSummary']['post']
          >[0]
          options: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.GetAggregateConformancePackComplianceSummary']['post']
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
      getPostXAmzTargetStarlingDoveServiceGetAggregateConformancePackComplianceSummaryMutationOptions<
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

export function getPostXAmzTargetStarlingDoveServiceGetAggregateDiscoveredResourceCountsMutationKey() {
  return [
    '#X-Amz-Target=StarlingDoveService.GetAggregateDiscoveredResourceCounts',
    '/#X-Amz-Target=StarlingDoveService.GetAggregateDiscoveredResourceCounts',
    'POST',
  ] as const
}

export function getPostXAmzTargetStarlingDoveServiceGetAggregateDiscoveredResourceCountsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.GetAggregateDiscoveredResourceCounts']['post']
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
          (typeof client)['#X-Amz-Target=StarlingDoveService.GetAggregateDiscoveredResourceCounts']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.GetAggregateDiscoveredResourceCounts']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.GetAggregateDiscoveredResourceCounts']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetStarlingDoveServiceGetAggregateDiscoveredResourceCountsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StarlingDoveService.GetAggregateDiscoveredResourceCounts'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostXAmzTargetStarlingDoveServiceGetAggregateDiscoveredResourceCounts<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.GetAggregateDiscoveredResourceCounts']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['#X-Amz-Target=StarlingDoveService.GetAggregateDiscoveredResourceCounts']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.GetAggregateDiscoveredResourceCounts']['post']
          >[0]
          options: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.GetAggregateDiscoveredResourceCounts']['post']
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
      getPostXAmzTargetStarlingDoveServiceGetAggregateDiscoveredResourceCountsMutationOptions<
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

export function getPostXAmzTargetStarlingDoveServiceGetAggregateResourceConfigMutationKey() {
  return [
    '#X-Amz-Target=StarlingDoveService.GetAggregateResourceConfig',
    '/#X-Amz-Target=StarlingDoveService.GetAggregateResourceConfig',
    'POST',
  ] as const
}

export function getPostXAmzTargetStarlingDoveServiceGetAggregateResourceConfigMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.GetAggregateResourceConfig']['post']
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
          (typeof client)['#X-Amz-Target=StarlingDoveService.GetAggregateResourceConfig']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.GetAggregateResourceConfig']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.GetAggregateResourceConfig']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStarlingDoveServiceGetAggregateResourceConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StarlingDoveService.GetAggregateResourceConfig'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostXAmzTargetStarlingDoveServiceGetAggregateResourceConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.GetAggregateResourceConfig']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['#X-Amz-Target=StarlingDoveService.GetAggregateResourceConfig']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.GetAggregateResourceConfig']['post']
          >[0]
          options: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.GetAggregateResourceConfig']['post']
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
      getPostXAmzTargetStarlingDoveServiceGetAggregateResourceConfigMutationOptions<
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

export function getPostXAmzTargetStarlingDoveServiceGetComplianceDetailsByConfigRuleMutationKey() {
  return [
    '#X-Amz-Target=StarlingDoveService.GetComplianceDetailsByConfigRule',
    '/#X-Amz-Target=StarlingDoveService.GetComplianceDetailsByConfigRule',
    'POST',
  ] as const
}

export function getPostXAmzTargetStarlingDoveServiceGetComplianceDetailsByConfigRuleMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.GetComplianceDetailsByConfigRule']['post']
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
          (typeof client)['#X-Amz-Target=StarlingDoveService.GetComplianceDetailsByConfigRule']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.GetComplianceDetailsByConfigRule']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.GetComplianceDetailsByConfigRule']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStarlingDoveServiceGetComplianceDetailsByConfigRuleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StarlingDoveService.GetComplianceDetailsByConfigRule'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostXAmzTargetStarlingDoveServiceGetComplianceDetailsByConfigRule<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.GetComplianceDetailsByConfigRule']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['#X-Amz-Target=StarlingDoveService.GetComplianceDetailsByConfigRule']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.GetComplianceDetailsByConfigRule']['post']
          >[0]
          options: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.GetComplianceDetailsByConfigRule']['post']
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
      getPostXAmzTargetStarlingDoveServiceGetComplianceDetailsByConfigRuleMutationOptions<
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

export function getPostXAmzTargetStarlingDoveServiceGetComplianceDetailsByResourceMutationKey() {
  return [
    '#X-Amz-Target=StarlingDoveService.GetComplianceDetailsByResource',
    '/#X-Amz-Target=StarlingDoveService.GetComplianceDetailsByResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetStarlingDoveServiceGetComplianceDetailsByResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.GetComplianceDetailsByResource']['post']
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
          (typeof client)['#X-Amz-Target=StarlingDoveService.GetComplianceDetailsByResource']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.GetComplianceDetailsByResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.GetComplianceDetailsByResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStarlingDoveServiceGetComplianceDetailsByResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StarlingDoveService.GetComplianceDetailsByResource'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostXAmzTargetStarlingDoveServiceGetComplianceDetailsByResource<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.GetComplianceDetailsByResource']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['#X-Amz-Target=StarlingDoveService.GetComplianceDetailsByResource']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.GetComplianceDetailsByResource']['post']
          >[0]
          options: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.GetComplianceDetailsByResource']['post']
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
      getPostXAmzTargetStarlingDoveServiceGetComplianceDetailsByResourceMutationOptions<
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

export function getPostXAmzTargetStarlingDoveServiceGetComplianceSummaryByConfigRuleMutationKey() {
  return [
    '#X-Amz-Target=StarlingDoveService.GetComplianceSummaryByConfigRule',
    '/#X-Amz-Target=StarlingDoveService.GetComplianceSummaryByConfigRule',
    'POST',
  ] as const
}

export function getPostXAmzTargetStarlingDoveServiceGetComplianceSummaryByConfigRuleMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.GetComplianceSummaryByConfigRule']['post']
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
          (typeof client)['#X-Amz-Target=StarlingDoveService.GetComplianceSummaryByConfigRule']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.GetComplianceSummaryByConfigRule']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.GetComplianceSummaryByConfigRule']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStarlingDoveServiceGetComplianceSummaryByConfigRuleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StarlingDoveService.GetComplianceSummaryByConfigRule'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostXAmzTargetStarlingDoveServiceGetComplianceSummaryByConfigRule<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.GetComplianceSummaryByConfigRule']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['#X-Amz-Target=StarlingDoveService.GetComplianceSummaryByConfigRule']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.GetComplianceSummaryByConfigRule']['post']
          >[0]
          options: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.GetComplianceSummaryByConfigRule']['post']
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
      getPostXAmzTargetStarlingDoveServiceGetComplianceSummaryByConfigRuleMutationOptions<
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

export function getPostXAmzTargetStarlingDoveServiceGetComplianceSummaryByResourceTypeMutationKey() {
  return [
    '#X-Amz-Target=StarlingDoveService.GetComplianceSummaryByResourceType',
    '/#X-Amz-Target=StarlingDoveService.GetComplianceSummaryByResourceType',
    'POST',
  ] as const
}

export function getPostXAmzTargetStarlingDoveServiceGetComplianceSummaryByResourceTypeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.GetComplianceSummaryByResourceType']['post']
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
          (typeof client)['#X-Amz-Target=StarlingDoveService.GetComplianceSummaryByResourceType']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.GetComplianceSummaryByResourceType']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.GetComplianceSummaryByResourceType']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetStarlingDoveServiceGetComplianceSummaryByResourceTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StarlingDoveService.GetComplianceSummaryByResourceType'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostXAmzTargetStarlingDoveServiceGetComplianceSummaryByResourceType<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.GetComplianceSummaryByResourceType']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['#X-Amz-Target=StarlingDoveService.GetComplianceSummaryByResourceType']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.GetComplianceSummaryByResourceType']['post']
          >[0]
          options: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.GetComplianceSummaryByResourceType']['post']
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
      getPostXAmzTargetStarlingDoveServiceGetComplianceSummaryByResourceTypeMutationOptions<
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

export function getPostXAmzTargetStarlingDoveServiceGetConformancePackComplianceDetailsMutationKey() {
  return [
    '#X-Amz-Target=StarlingDoveService.GetConformancePackComplianceDetails',
    '/#X-Amz-Target=StarlingDoveService.GetConformancePackComplianceDetails',
    'POST',
  ] as const
}

export function getPostXAmzTargetStarlingDoveServiceGetConformancePackComplianceDetailsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.GetConformancePackComplianceDetails']['post']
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
          (typeof client)['#X-Amz-Target=StarlingDoveService.GetConformancePackComplianceDetails']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.GetConformancePackComplianceDetails']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.GetConformancePackComplianceDetails']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetStarlingDoveServiceGetConformancePackComplianceDetailsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StarlingDoveService.GetConformancePackComplianceDetails'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostXAmzTargetStarlingDoveServiceGetConformancePackComplianceDetails<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.GetConformancePackComplianceDetails']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['#X-Amz-Target=StarlingDoveService.GetConformancePackComplianceDetails']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.GetConformancePackComplianceDetails']['post']
          >[0]
          options: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.GetConformancePackComplianceDetails']['post']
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
      getPostXAmzTargetStarlingDoveServiceGetConformancePackComplianceDetailsMutationOptions<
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

export function getPostXAmzTargetStarlingDoveServiceGetConformancePackComplianceSummaryMutationKey() {
  return [
    '#X-Amz-Target=StarlingDoveService.GetConformancePackComplianceSummary',
    '/#X-Amz-Target=StarlingDoveService.GetConformancePackComplianceSummary',
    'POST',
  ] as const
}

export function getPostXAmzTargetStarlingDoveServiceGetConformancePackComplianceSummaryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.GetConformancePackComplianceSummary']['post']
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
          (typeof client)['#X-Amz-Target=StarlingDoveService.GetConformancePackComplianceSummary']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.GetConformancePackComplianceSummary']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.GetConformancePackComplianceSummary']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetStarlingDoveServiceGetConformancePackComplianceSummaryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StarlingDoveService.GetConformancePackComplianceSummary'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostXAmzTargetStarlingDoveServiceGetConformancePackComplianceSummary<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.GetConformancePackComplianceSummary']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['#X-Amz-Target=StarlingDoveService.GetConformancePackComplianceSummary']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.GetConformancePackComplianceSummary']['post']
          >[0]
          options: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.GetConformancePackComplianceSummary']['post']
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
      getPostXAmzTargetStarlingDoveServiceGetConformancePackComplianceSummaryMutationOptions<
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

export function getPostXAmzTargetStarlingDoveServiceGetCustomRulePolicyMutationKey() {
  return [
    '#X-Amz-Target=StarlingDoveService.GetCustomRulePolicy',
    '/#X-Amz-Target=StarlingDoveService.GetCustomRulePolicy',
    'POST',
  ] as const
}

export function getPostXAmzTargetStarlingDoveServiceGetCustomRulePolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=StarlingDoveService.GetCustomRulePolicy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=StarlingDoveService.GetCustomRulePolicy']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.GetCustomRulePolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.GetCustomRulePolicy']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStarlingDoveServiceGetCustomRulePolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StarlingDoveService.GetCustomRulePolicy'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostXAmzTargetStarlingDoveServiceGetCustomRulePolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=StarlingDoveService.GetCustomRulePolicy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['#X-Amz-Target=StarlingDoveService.GetCustomRulePolicy']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.GetCustomRulePolicy']['post']
          >[0]
          options: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.GetCustomRulePolicy']['post']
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
    const mutationDefaults = getPostXAmzTargetStarlingDoveServiceGetCustomRulePolicyMutationOptions<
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

export function getPostXAmzTargetStarlingDoveServiceGetDiscoveredResourceCountsMutationKey() {
  return [
    '#X-Amz-Target=StarlingDoveService.GetDiscoveredResourceCounts',
    '/#X-Amz-Target=StarlingDoveService.GetDiscoveredResourceCounts',
    'POST',
  ] as const
}

export function getPostXAmzTargetStarlingDoveServiceGetDiscoveredResourceCountsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.GetDiscoveredResourceCounts']['post']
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
          (typeof client)['#X-Amz-Target=StarlingDoveService.GetDiscoveredResourceCounts']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.GetDiscoveredResourceCounts']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.GetDiscoveredResourceCounts']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStarlingDoveServiceGetDiscoveredResourceCountsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StarlingDoveService.GetDiscoveredResourceCounts'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostXAmzTargetStarlingDoveServiceGetDiscoveredResourceCounts<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.GetDiscoveredResourceCounts']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['#X-Amz-Target=StarlingDoveService.GetDiscoveredResourceCounts']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.GetDiscoveredResourceCounts']['post']
          >[0]
          options: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.GetDiscoveredResourceCounts']['post']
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
      getPostXAmzTargetStarlingDoveServiceGetDiscoveredResourceCountsMutationOptions<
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

export function getPostXAmzTargetStarlingDoveServiceGetOrganizationConfigRuleDetailedStatusMutationKey() {
  return [
    '#X-Amz-Target=StarlingDoveService.GetOrganizationConfigRuleDetailedStatus',
    '/#X-Amz-Target=StarlingDoveService.GetOrganizationConfigRuleDetailedStatus',
    'POST',
  ] as const
}

export function getPostXAmzTargetStarlingDoveServiceGetOrganizationConfigRuleDetailedStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.GetOrganizationConfigRuleDetailedStatus']['post']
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
          (typeof client)['#X-Amz-Target=StarlingDoveService.GetOrganizationConfigRuleDetailedStatus']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.GetOrganizationConfigRuleDetailedStatus']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.GetOrganizationConfigRuleDetailedStatus']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetStarlingDoveServiceGetOrganizationConfigRuleDetailedStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StarlingDoveService.GetOrganizationConfigRuleDetailedStatus'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostXAmzTargetStarlingDoveServiceGetOrganizationConfigRuleDetailedStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.GetOrganizationConfigRuleDetailedStatus']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['#X-Amz-Target=StarlingDoveService.GetOrganizationConfigRuleDetailedStatus']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.GetOrganizationConfigRuleDetailedStatus']['post']
          >[0]
          options: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.GetOrganizationConfigRuleDetailedStatus']['post']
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
      getPostXAmzTargetStarlingDoveServiceGetOrganizationConfigRuleDetailedStatusMutationOptions<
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

export function getPostXAmzTargetStarlingDoveServiceGetOrganizationConformancePackDetailedStatusMutationKey() {
  return [
    '#X-Amz-Target=StarlingDoveService.GetOrganizationConformancePackDetailedStatus',
    '/#X-Amz-Target=StarlingDoveService.GetOrganizationConformancePackDetailedStatus',
    'POST',
  ] as const
}

export function getPostXAmzTargetStarlingDoveServiceGetOrganizationConformancePackDetailedStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.GetOrganizationConformancePackDetailedStatus']['post']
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
          (typeof client)['#X-Amz-Target=StarlingDoveService.GetOrganizationConformancePackDetailedStatus']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.GetOrganizationConformancePackDetailedStatus']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.GetOrganizationConformancePackDetailedStatus']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetStarlingDoveServiceGetOrganizationConformancePackDetailedStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StarlingDoveService.GetOrganizationConformancePackDetailedStatus'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostXAmzTargetStarlingDoveServiceGetOrganizationConformancePackDetailedStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.GetOrganizationConformancePackDetailedStatus']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['#X-Amz-Target=StarlingDoveService.GetOrganizationConformancePackDetailedStatus']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.GetOrganizationConformancePackDetailedStatus']['post']
          >[0]
          options: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.GetOrganizationConformancePackDetailedStatus']['post']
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
      getPostXAmzTargetStarlingDoveServiceGetOrganizationConformancePackDetailedStatusMutationOptions<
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

export function getPostXAmzTargetStarlingDoveServiceGetOrganizationCustomRulePolicyMutationKey() {
  return [
    '#X-Amz-Target=StarlingDoveService.GetOrganizationCustomRulePolicy',
    '/#X-Amz-Target=StarlingDoveService.GetOrganizationCustomRulePolicy',
    'POST',
  ] as const
}

export function getPostXAmzTargetStarlingDoveServiceGetOrganizationCustomRulePolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.GetOrganizationCustomRulePolicy']['post']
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
          (typeof client)['#X-Amz-Target=StarlingDoveService.GetOrganizationCustomRulePolicy']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.GetOrganizationCustomRulePolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.GetOrganizationCustomRulePolicy']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStarlingDoveServiceGetOrganizationCustomRulePolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StarlingDoveService.GetOrganizationCustomRulePolicy'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostXAmzTargetStarlingDoveServiceGetOrganizationCustomRulePolicy<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.GetOrganizationCustomRulePolicy']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['#X-Amz-Target=StarlingDoveService.GetOrganizationCustomRulePolicy']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.GetOrganizationCustomRulePolicy']['post']
          >[0]
          options: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.GetOrganizationCustomRulePolicy']['post']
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
      getPostXAmzTargetStarlingDoveServiceGetOrganizationCustomRulePolicyMutationOptions<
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

export function getPostXAmzTargetStarlingDoveServiceGetResourceConfigHistoryMutationKey() {
  return [
    '#X-Amz-Target=StarlingDoveService.GetResourceConfigHistory',
    '/#X-Amz-Target=StarlingDoveService.GetResourceConfigHistory',
    'POST',
  ] as const
}

export function getPostXAmzTargetStarlingDoveServiceGetResourceConfigHistoryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.GetResourceConfigHistory']['post']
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
          (typeof client)['#X-Amz-Target=StarlingDoveService.GetResourceConfigHistory']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.GetResourceConfigHistory']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.GetResourceConfigHistory']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStarlingDoveServiceGetResourceConfigHistoryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StarlingDoveService.GetResourceConfigHistory'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostXAmzTargetStarlingDoveServiceGetResourceConfigHistory<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.GetResourceConfigHistory']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['#X-Amz-Target=StarlingDoveService.GetResourceConfigHistory']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.GetResourceConfigHistory']['post']
          >[0]
          options: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.GetResourceConfigHistory']['post']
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
      getPostXAmzTargetStarlingDoveServiceGetResourceConfigHistoryMutationOptions<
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

export function getPostXAmzTargetStarlingDoveServiceGetResourceEvaluationSummaryMutationKey() {
  return [
    '#X-Amz-Target=StarlingDoveService.GetResourceEvaluationSummary',
    '/#X-Amz-Target=StarlingDoveService.GetResourceEvaluationSummary',
    'POST',
  ] as const
}

export function getPostXAmzTargetStarlingDoveServiceGetResourceEvaluationSummaryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.GetResourceEvaluationSummary']['post']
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
          (typeof client)['#X-Amz-Target=StarlingDoveService.GetResourceEvaluationSummary']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.GetResourceEvaluationSummary']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.GetResourceEvaluationSummary']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStarlingDoveServiceGetResourceEvaluationSummaryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StarlingDoveService.GetResourceEvaluationSummary'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostXAmzTargetStarlingDoveServiceGetResourceEvaluationSummary<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.GetResourceEvaluationSummary']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['#X-Amz-Target=StarlingDoveService.GetResourceEvaluationSummary']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.GetResourceEvaluationSummary']['post']
          >[0]
          options: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.GetResourceEvaluationSummary']['post']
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
      getPostXAmzTargetStarlingDoveServiceGetResourceEvaluationSummaryMutationOptions<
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

export function getPostXAmzTargetStarlingDoveServiceGetStoredQueryMutationKey() {
  return [
    '#X-Amz-Target=StarlingDoveService.GetStoredQuery',
    '/#X-Amz-Target=StarlingDoveService.GetStoredQuery',
    'POST',
  ] as const
}

export function getPostXAmzTargetStarlingDoveServiceGetStoredQueryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=StarlingDoveService.GetStoredQuery']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=StarlingDoveService.GetStoredQuery']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.GetStoredQuery']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.GetStoredQuery']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStarlingDoveServiceGetStoredQueryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=StarlingDoveService.GetStoredQuery'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function injectPostXAmzTargetStarlingDoveServiceGetStoredQuery<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=StarlingDoveService.GetStoredQuery']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['#X-Amz-Target=StarlingDoveService.GetStoredQuery']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.GetStoredQuery']['post']
          >[0]
          options: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.GetStoredQuery']['post']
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
    const mutationDefaults = getPostXAmzTargetStarlingDoveServiceGetStoredQueryMutationOptions<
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

export function getPostXAmzTargetStarlingDoveServiceListAggregateDiscoveredResourcesMutationKey() {
  return [
    '#X-Amz-Target=StarlingDoveService.ListAggregateDiscoveredResources',
    '/#X-Amz-Target=StarlingDoveService.ListAggregateDiscoveredResources',
    'POST',
  ] as const
}

export function getPostXAmzTargetStarlingDoveServiceListAggregateDiscoveredResourcesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.ListAggregateDiscoveredResources']['post']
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
          (typeof client)['#X-Amz-Target=StarlingDoveService.ListAggregateDiscoveredResources']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.ListAggregateDiscoveredResources']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.ListAggregateDiscoveredResources']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStarlingDoveServiceListAggregateDiscoveredResourcesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StarlingDoveService.ListAggregateDiscoveredResources'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostXAmzTargetStarlingDoveServiceListAggregateDiscoveredResources<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.ListAggregateDiscoveredResources']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['#X-Amz-Target=StarlingDoveService.ListAggregateDiscoveredResources']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.ListAggregateDiscoveredResources']['post']
          >[0]
          options: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.ListAggregateDiscoveredResources']['post']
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
      getPostXAmzTargetStarlingDoveServiceListAggregateDiscoveredResourcesMutationOptions<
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

export function getPostXAmzTargetStarlingDoveServiceListConformancePackComplianceScoresMutationKey() {
  return [
    '#X-Amz-Target=StarlingDoveService.ListConformancePackComplianceScores',
    '/#X-Amz-Target=StarlingDoveService.ListConformancePackComplianceScores',
    'POST',
  ] as const
}

export function getPostXAmzTargetStarlingDoveServiceListConformancePackComplianceScoresMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.ListConformancePackComplianceScores']['post']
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
          (typeof client)['#X-Amz-Target=StarlingDoveService.ListConformancePackComplianceScores']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.ListConformancePackComplianceScores']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.ListConformancePackComplianceScores']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetStarlingDoveServiceListConformancePackComplianceScoresMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StarlingDoveService.ListConformancePackComplianceScores'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostXAmzTargetStarlingDoveServiceListConformancePackComplianceScores<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.ListConformancePackComplianceScores']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['#X-Amz-Target=StarlingDoveService.ListConformancePackComplianceScores']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.ListConformancePackComplianceScores']['post']
          >[0]
          options: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.ListConformancePackComplianceScores']['post']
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
      getPostXAmzTargetStarlingDoveServiceListConformancePackComplianceScoresMutationOptions<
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

export function getPostXAmzTargetStarlingDoveServiceListDiscoveredResourcesMutationKey() {
  return [
    '#X-Amz-Target=StarlingDoveService.ListDiscoveredResources',
    '/#X-Amz-Target=StarlingDoveService.ListDiscoveredResources',
    'POST',
  ] as const
}

export function getPostXAmzTargetStarlingDoveServiceListDiscoveredResourcesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.ListDiscoveredResources']['post']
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
          (typeof client)['#X-Amz-Target=StarlingDoveService.ListDiscoveredResources']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.ListDiscoveredResources']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.ListDiscoveredResources']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStarlingDoveServiceListDiscoveredResourcesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StarlingDoveService.ListDiscoveredResources'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostXAmzTargetStarlingDoveServiceListDiscoveredResources<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.ListDiscoveredResources']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['#X-Amz-Target=StarlingDoveService.ListDiscoveredResources']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.ListDiscoveredResources']['post']
          >[0]
          options: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.ListDiscoveredResources']['post']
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
      getPostXAmzTargetStarlingDoveServiceListDiscoveredResourcesMutationOptions<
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

export function getPostXAmzTargetStarlingDoveServiceListResourceEvaluationsMutationKey() {
  return [
    '#X-Amz-Target=StarlingDoveService.ListResourceEvaluations',
    '/#X-Amz-Target=StarlingDoveService.ListResourceEvaluations',
    'POST',
  ] as const
}

export function getPostXAmzTargetStarlingDoveServiceListResourceEvaluationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.ListResourceEvaluations']['post']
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
          (typeof client)['#X-Amz-Target=StarlingDoveService.ListResourceEvaluations']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.ListResourceEvaluations']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.ListResourceEvaluations']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStarlingDoveServiceListResourceEvaluationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StarlingDoveService.ListResourceEvaluations'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostXAmzTargetStarlingDoveServiceListResourceEvaluations<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.ListResourceEvaluations']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['#X-Amz-Target=StarlingDoveService.ListResourceEvaluations']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.ListResourceEvaluations']['post']
          >[0]
          options: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.ListResourceEvaluations']['post']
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
      getPostXAmzTargetStarlingDoveServiceListResourceEvaluationsMutationOptions<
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

export function getPostXAmzTargetStarlingDoveServiceListStoredQueriesMutationKey() {
  return [
    '#X-Amz-Target=StarlingDoveService.ListStoredQueries',
    '/#X-Amz-Target=StarlingDoveService.ListStoredQueries',
    'POST',
  ] as const
}

export function getPostXAmzTargetStarlingDoveServiceListStoredQueriesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=StarlingDoveService.ListStoredQueries']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=StarlingDoveService.ListStoredQueries']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.ListStoredQueries']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.ListStoredQueries']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStarlingDoveServiceListStoredQueriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StarlingDoveService.ListStoredQueries'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostXAmzTargetStarlingDoveServiceListStoredQueries<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=StarlingDoveService.ListStoredQueries']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['#X-Amz-Target=StarlingDoveService.ListStoredQueries']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.ListStoredQueries']['post']
          >[0]
          options: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.ListStoredQueries']['post']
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
    const mutationDefaults = getPostXAmzTargetStarlingDoveServiceListStoredQueriesMutationOptions<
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

export function getPostXAmzTargetStarlingDoveServiceListTagsForResourceMutationKey() {
  return [
    '#X-Amz-Target=StarlingDoveService.ListTagsForResource',
    '/#X-Amz-Target=StarlingDoveService.ListTagsForResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetStarlingDoveServiceListTagsForResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=StarlingDoveService.ListTagsForResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=StarlingDoveService.ListTagsForResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.ListTagsForResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.ListTagsForResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStarlingDoveServiceListTagsForResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StarlingDoveService.ListTagsForResource'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostXAmzTargetStarlingDoveServiceListTagsForResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=StarlingDoveService.ListTagsForResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['#X-Amz-Target=StarlingDoveService.ListTagsForResource']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.ListTagsForResource']['post']
          >[0]
          options: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.ListTagsForResource']['post']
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
    const mutationDefaults = getPostXAmzTargetStarlingDoveServiceListTagsForResourceMutationOptions<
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

export function getPostXAmzTargetStarlingDoveServicePutAggregationAuthorizationMutationKey() {
  return [
    '#X-Amz-Target=StarlingDoveService.PutAggregationAuthorization',
    '/#X-Amz-Target=StarlingDoveService.PutAggregationAuthorization',
    'POST',
  ] as const
}

export function getPostXAmzTargetStarlingDoveServicePutAggregationAuthorizationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.PutAggregationAuthorization']['post']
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
          (typeof client)['#X-Amz-Target=StarlingDoveService.PutAggregationAuthorization']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.PutAggregationAuthorization']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.PutAggregationAuthorization']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStarlingDoveServicePutAggregationAuthorizationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StarlingDoveService.PutAggregationAuthorization'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostXAmzTargetStarlingDoveServicePutAggregationAuthorization<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.PutAggregationAuthorization']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['#X-Amz-Target=StarlingDoveService.PutAggregationAuthorization']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.PutAggregationAuthorization']['post']
          >[0]
          options: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.PutAggregationAuthorization']['post']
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
      getPostXAmzTargetStarlingDoveServicePutAggregationAuthorizationMutationOptions<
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

export function getPostXAmzTargetStarlingDoveServicePutConfigRuleMutationKey() {
  return [
    '#X-Amz-Target=StarlingDoveService.PutConfigRule',
    '/#X-Amz-Target=StarlingDoveService.PutConfigRule',
    'POST',
  ] as const
}

export function getPostXAmzTargetStarlingDoveServicePutConfigRuleMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=StarlingDoveService.PutConfigRule']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=StarlingDoveService.PutConfigRule']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.PutConfigRule']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.PutConfigRule']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStarlingDoveServicePutConfigRuleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=StarlingDoveService.PutConfigRule'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function injectPostXAmzTargetStarlingDoveServicePutConfigRule<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=StarlingDoveService.PutConfigRule']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['#X-Amz-Target=StarlingDoveService.PutConfigRule']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.PutConfigRule']['post']
          >[0]
          options: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.PutConfigRule']['post']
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
    const mutationDefaults = getPostXAmzTargetStarlingDoveServicePutConfigRuleMutationOptions<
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

export function getPostXAmzTargetStarlingDoveServicePutConfigurationAggregatorMutationKey() {
  return [
    '#X-Amz-Target=StarlingDoveService.PutConfigurationAggregator',
    '/#X-Amz-Target=StarlingDoveService.PutConfigurationAggregator',
    'POST',
  ] as const
}

export function getPostXAmzTargetStarlingDoveServicePutConfigurationAggregatorMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.PutConfigurationAggregator']['post']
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
          (typeof client)['#X-Amz-Target=StarlingDoveService.PutConfigurationAggregator']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.PutConfigurationAggregator']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.PutConfigurationAggregator']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStarlingDoveServicePutConfigurationAggregatorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StarlingDoveService.PutConfigurationAggregator'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostXAmzTargetStarlingDoveServicePutConfigurationAggregator<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.PutConfigurationAggregator']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['#X-Amz-Target=StarlingDoveService.PutConfigurationAggregator']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.PutConfigurationAggregator']['post']
          >[0]
          options: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.PutConfigurationAggregator']['post']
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
      getPostXAmzTargetStarlingDoveServicePutConfigurationAggregatorMutationOptions<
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

export function getPostXAmzTargetStarlingDoveServicePutConfigurationRecorderMutationKey() {
  return [
    '#X-Amz-Target=StarlingDoveService.PutConfigurationRecorder',
    '/#X-Amz-Target=StarlingDoveService.PutConfigurationRecorder',
    'POST',
  ] as const
}

export function getPostXAmzTargetStarlingDoveServicePutConfigurationRecorderMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.PutConfigurationRecorder']['post']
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
          (typeof client)['#X-Amz-Target=StarlingDoveService.PutConfigurationRecorder']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.PutConfigurationRecorder']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.PutConfigurationRecorder']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStarlingDoveServicePutConfigurationRecorderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StarlingDoveService.PutConfigurationRecorder'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostXAmzTargetStarlingDoveServicePutConfigurationRecorder<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.PutConfigurationRecorder']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['#X-Amz-Target=StarlingDoveService.PutConfigurationRecorder']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.PutConfigurationRecorder']['post']
          >[0]
          options: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.PutConfigurationRecorder']['post']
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
      getPostXAmzTargetStarlingDoveServicePutConfigurationRecorderMutationOptions<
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

export function getPostXAmzTargetStarlingDoveServicePutConformancePackMutationKey() {
  return [
    '#X-Amz-Target=StarlingDoveService.PutConformancePack',
    '/#X-Amz-Target=StarlingDoveService.PutConformancePack',
    'POST',
  ] as const
}

export function getPostXAmzTargetStarlingDoveServicePutConformancePackMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=StarlingDoveService.PutConformancePack']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=StarlingDoveService.PutConformancePack']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.PutConformancePack']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.PutConformancePack']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStarlingDoveServicePutConformancePackMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StarlingDoveService.PutConformancePack'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostXAmzTargetStarlingDoveServicePutConformancePack<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=StarlingDoveService.PutConformancePack']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['#X-Amz-Target=StarlingDoveService.PutConformancePack']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.PutConformancePack']['post']
          >[0]
          options: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.PutConformancePack']['post']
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
    const mutationDefaults = getPostXAmzTargetStarlingDoveServicePutConformancePackMutationOptions<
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

export function getPostXAmzTargetStarlingDoveServicePutDeliveryChannelMutationKey() {
  return [
    '#X-Amz-Target=StarlingDoveService.PutDeliveryChannel',
    '/#X-Amz-Target=StarlingDoveService.PutDeliveryChannel',
    'POST',
  ] as const
}

export function getPostXAmzTargetStarlingDoveServicePutDeliveryChannelMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=StarlingDoveService.PutDeliveryChannel']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=StarlingDoveService.PutDeliveryChannel']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.PutDeliveryChannel']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.PutDeliveryChannel']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStarlingDoveServicePutDeliveryChannelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StarlingDoveService.PutDeliveryChannel'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostXAmzTargetStarlingDoveServicePutDeliveryChannel<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=StarlingDoveService.PutDeliveryChannel']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['#X-Amz-Target=StarlingDoveService.PutDeliveryChannel']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.PutDeliveryChannel']['post']
          >[0]
          options: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.PutDeliveryChannel']['post']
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
    const mutationDefaults = getPostXAmzTargetStarlingDoveServicePutDeliveryChannelMutationOptions<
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

export function getPostXAmzTargetStarlingDoveServicePutEvaluationsMutationKey() {
  return [
    '#X-Amz-Target=StarlingDoveService.PutEvaluations',
    '/#X-Amz-Target=StarlingDoveService.PutEvaluations',
    'POST',
  ] as const
}

export function getPostXAmzTargetStarlingDoveServicePutEvaluationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=StarlingDoveService.PutEvaluations']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=StarlingDoveService.PutEvaluations']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.PutEvaluations']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.PutEvaluations']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStarlingDoveServicePutEvaluationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=StarlingDoveService.PutEvaluations'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function injectPostXAmzTargetStarlingDoveServicePutEvaluations<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=StarlingDoveService.PutEvaluations']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['#X-Amz-Target=StarlingDoveService.PutEvaluations']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.PutEvaluations']['post']
          >[0]
          options: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.PutEvaluations']['post']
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
    const mutationDefaults = getPostXAmzTargetStarlingDoveServicePutEvaluationsMutationOptions<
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

export function getPostXAmzTargetStarlingDoveServicePutExternalEvaluationMutationKey() {
  return [
    '#X-Amz-Target=StarlingDoveService.PutExternalEvaluation',
    '/#X-Amz-Target=StarlingDoveService.PutExternalEvaluation',
    'POST',
  ] as const
}

export function getPostXAmzTargetStarlingDoveServicePutExternalEvaluationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=StarlingDoveService.PutExternalEvaluation']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=StarlingDoveService.PutExternalEvaluation']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.PutExternalEvaluation']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.PutExternalEvaluation']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStarlingDoveServicePutExternalEvaluationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StarlingDoveService.PutExternalEvaluation'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostXAmzTargetStarlingDoveServicePutExternalEvaluation<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=StarlingDoveService.PutExternalEvaluation']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['#X-Amz-Target=StarlingDoveService.PutExternalEvaluation']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.PutExternalEvaluation']['post']
          >[0]
          options: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.PutExternalEvaluation']['post']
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
      getPostXAmzTargetStarlingDoveServicePutExternalEvaluationMutationOptions<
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

export function getPostXAmzTargetStarlingDoveServicePutOrganizationConfigRuleMutationKey() {
  return [
    '#X-Amz-Target=StarlingDoveService.PutOrganizationConfigRule',
    '/#X-Amz-Target=StarlingDoveService.PutOrganizationConfigRule',
    'POST',
  ] as const
}

export function getPostXAmzTargetStarlingDoveServicePutOrganizationConfigRuleMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.PutOrganizationConfigRule']['post']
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
          (typeof client)['#X-Amz-Target=StarlingDoveService.PutOrganizationConfigRule']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.PutOrganizationConfigRule']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.PutOrganizationConfigRule']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStarlingDoveServicePutOrganizationConfigRuleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StarlingDoveService.PutOrganizationConfigRule'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostXAmzTargetStarlingDoveServicePutOrganizationConfigRule<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.PutOrganizationConfigRule']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['#X-Amz-Target=StarlingDoveService.PutOrganizationConfigRule']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.PutOrganizationConfigRule']['post']
          >[0]
          options: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.PutOrganizationConfigRule']['post']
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
      getPostXAmzTargetStarlingDoveServicePutOrganizationConfigRuleMutationOptions<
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

export function getPostXAmzTargetStarlingDoveServicePutOrganizationConformancePackMutationKey() {
  return [
    '#X-Amz-Target=StarlingDoveService.PutOrganizationConformancePack',
    '/#X-Amz-Target=StarlingDoveService.PutOrganizationConformancePack',
    'POST',
  ] as const
}

export function getPostXAmzTargetStarlingDoveServicePutOrganizationConformancePackMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.PutOrganizationConformancePack']['post']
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
          (typeof client)['#X-Amz-Target=StarlingDoveService.PutOrganizationConformancePack']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.PutOrganizationConformancePack']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.PutOrganizationConformancePack']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStarlingDoveServicePutOrganizationConformancePackMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StarlingDoveService.PutOrganizationConformancePack'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostXAmzTargetStarlingDoveServicePutOrganizationConformancePack<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.PutOrganizationConformancePack']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['#X-Amz-Target=StarlingDoveService.PutOrganizationConformancePack']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.PutOrganizationConformancePack']['post']
          >[0]
          options: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.PutOrganizationConformancePack']['post']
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
      getPostXAmzTargetStarlingDoveServicePutOrganizationConformancePackMutationOptions<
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

export function getPostXAmzTargetStarlingDoveServicePutRemediationConfigurationsMutationKey() {
  return [
    '#X-Amz-Target=StarlingDoveService.PutRemediationConfigurations',
    '/#X-Amz-Target=StarlingDoveService.PutRemediationConfigurations',
    'POST',
  ] as const
}

export function getPostXAmzTargetStarlingDoveServicePutRemediationConfigurationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.PutRemediationConfigurations']['post']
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
          (typeof client)['#X-Amz-Target=StarlingDoveService.PutRemediationConfigurations']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.PutRemediationConfigurations']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.PutRemediationConfigurations']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStarlingDoveServicePutRemediationConfigurationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StarlingDoveService.PutRemediationConfigurations'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostXAmzTargetStarlingDoveServicePutRemediationConfigurations<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.PutRemediationConfigurations']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['#X-Amz-Target=StarlingDoveService.PutRemediationConfigurations']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.PutRemediationConfigurations']['post']
          >[0]
          options: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.PutRemediationConfigurations']['post']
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
      getPostXAmzTargetStarlingDoveServicePutRemediationConfigurationsMutationOptions<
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

export function getPostXAmzTargetStarlingDoveServicePutRemediationExceptionsMutationKey() {
  return [
    '#X-Amz-Target=StarlingDoveService.PutRemediationExceptions',
    '/#X-Amz-Target=StarlingDoveService.PutRemediationExceptions',
    'POST',
  ] as const
}

export function getPostXAmzTargetStarlingDoveServicePutRemediationExceptionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.PutRemediationExceptions']['post']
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
          (typeof client)['#X-Amz-Target=StarlingDoveService.PutRemediationExceptions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.PutRemediationExceptions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.PutRemediationExceptions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStarlingDoveServicePutRemediationExceptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StarlingDoveService.PutRemediationExceptions'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostXAmzTargetStarlingDoveServicePutRemediationExceptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.PutRemediationExceptions']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['#X-Amz-Target=StarlingDoveService.PutRemediationExceptions']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.PutRemediationExceptions']['post']
          >[0]
          options: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.PutRemediationExceptions']['post']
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
      getPostXAmzTargetStarlingDoveServicePutRemediationExceptionsMutationOptions<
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

export function getPostXAmzTargetStarlingDoveServicePutResourceConfigMutationKey() {
  return [
    '#X-Amz-Target=StarlingDoveService.PutResourceConfig',
    '/#X-Amz-Target=StarlingDoveService.PutResourceConfig',
    'POST',
  ] as const
}

export function getPostXAmzTargetStarlingDoveServicePutResourceConfigMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=StarlingDoveService.PutResourceConfig']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=StarlingDoveService.PutResourceConfig']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.PutResourceConfig']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.PutResourceConfig']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStarlingDoveServicePutResourceConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StarlingDoveService.PutResourceConfig'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostXAmzTargetStarlingDoveServicePutResourceConfig<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=StarlingDoveService.PutResourceConfig']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['#X-Amz-Target=StarlingDoveService.PutResourceConfig']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.PutResourceConfig']['post']
          >[0]
          options: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.PutResourceConfig']['post']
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
    const mutationDefaults = getPostXAmzTargetStarlingDoveServicePutResourceConfigMutationOptions<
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

export function getPostXAmzTargetStarlingDoveServicePutRetentionConfigurationMutationKey() {
  return [
    '#X-Amz-Target=StarlingDoveService.PutRetentionConfiguration',
    '/#X-Amz-Target=StarlingDoveService.PutRetentionConfiguration',
    'POST',
  ] as const
}

export function getPostXAmzTargetStarlingDoveServicePutRetentionConfigurationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.PutRetentionConfiguration']['post']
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
          (typeof client)['#X-Amz-Target=StarlingDoveService.PutRetentionConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.PutRetentionConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.PutRetentionConfiguration']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStarlingDoveServicePutRetentionConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StarlingDoveService.PutRetentionConfiguration'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostXAmzTargetStarlingDoveServicePutRetentionConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.PutRetentionConfiguration']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['#X-Amz-Target=StarlingDoveService.PutRetentionConfiguration']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.PutRetentionConfiguration']['post']
          >[0]
          options: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.PutRetentionConfiguration']['post']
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
      getPostXAmzTargetStarlingDoveServicePutRetentionConfigurationMutationOptions<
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

export function getPostXAmzTargetStarlingDoveServicePutStoredQueryMutationKey() {
  return [
    '#X-Amz-Target=StarlingDoveService.PutStoredQuery',
    '/#X-Amz-Target=StarlingDoveService.PutStoredQuery',
    'POST',
  ] as const
}

export function getPostXAmzTargetStarlingDoveServicePutStoredQueryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=StarlingDoveService.PutStoredQuery']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=StarlingDoveService.PutStoredQuery']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.PutStoredQuery']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.PutStoredQuery']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStarlingDoveServicePutStoredQueryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=StarlingDoveService.PutStoredQuery'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function injectPostXAmzTargetStarlingDoveServicePutStoredQuery<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=StarlingDoveService.PutStoredQuery']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['#X-Amz-Target=StarlingDoveService.PutStoredQuery']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.PutStoredQuery']['post']
          >[0]
          options: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.PutStoredQuery']['post']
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
    const mutationDefaults = getPostXAmzTargetStarlingDoveServicePutStoredQueryMutationOptions<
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

export function getPostXAmzTargetStarlingDoveServiceSelectAggregateResourceConfigMutationKey() {
  return [
    '#X-Amz-Target=StarlingDoveService.SelectAggregateResourceConfig',
    '/#X-Amz-Target=StarlingDoveService.SelectAggregateResourceConfig',
    'POST',
  ] as const
}

export function getPostXAmzTargetStarlingDoveServiceSelectAggregateResourceConfigMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.SelectAggregateResourceConfig']['post']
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
          (typeof client)['#X-Amz-Target=StarlingDoveService.SelectAggregateResourceConfig']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.SelectAggregateResourceConfig']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.SelectAggregateResourceConfig']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStarlingDoveServiceSelectAggregateResourceConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StarlingDoveService.SelectAggregateResourceConfig'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostXAmzTargetStarlingDoveServiceSelectAggregateResourceConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.SelectAggregateResourceConfig']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['#X-Amz-Target=StarlingDoveService.SelectAggregateResourceConfig']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.SelectAggregateResourceConfig']['post']
          >[0]
          options: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.SelectAggregateResourceConfig']['post']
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
      getPostXAmzTargetStarlingDoveServiceSelectAggregateResourceConfigMutationOptions<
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

export function getPostXAmzTargetStarlingDoveServiceSelectResourceConfigMutationKey() {
  return [
    '#X-Amz-Target=StarlingDoveService.SelectResourceConfig',
    '/#X-Amz-Target=StarlingDoveService.SelectResourceConfig',
    'POST',
  ] as const
}

export function getPostXAmzTargetStarlingDoveServiceSelectResourceConfigMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=StarlingDoveService.SelectResourceConfig']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=StarlingDoveService.SelectResourceConfig']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.SelectResourceConfig']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.SelectResourceConfig']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStarlingDoveServiceSelectResourceConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StarlingDoveService.SelectResourceConfig'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostXAmzTargetStarlingDoveServiceSelectResourceConfig<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=StarlingDoveService.SelectResourceConfig']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['#X-Amz-Target=StarlingDoveService.SelectResourceConfig']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.SelectResourceConfig']['post']
          >[0]
          options: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.SelectResourceConfig']['post']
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
      getPostXAmzTargetStarlingDoveServiceSelectResourceConfigMutationOptions<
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

export function getPostXAmzTargetStarlingDoveServiceStartConfigRulesEvaluationMutationKey() {
  return [
    '#X-Amz-Target=StarlingDoveService.StartConfigRulesEvaluation',
    '/#X-Amz-Target=StarlingDoveService.StartConfigRulesEvaluation',
    'POST',
  ] as const
}

export function getPostXAmzTargetStarlingDoveServiceStartConfigRulesEvaluationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.StartConfigRulesEvaluation']['post']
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
          (typeof client)['#X-Amz-Target=StarlingDoveService.StartConfigRulesEvaluation']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.StartConfigRulesEvaluation']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.StartConfigRulesEvaluation']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStarlingDoveServiceStartConfigRulesEvaluationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StarlingDoveService.StartConfigRulesEvaluation'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostXAmzTargetStarlingDoveServiceStartConfigRulesEvaluation<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.StartConfigRulesEvaluation']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['#X-Amz-Target=StarlingDoveService.StartConfigRulesEvaluation']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.StartConfigRulesEvaluation']['post']
          >[0]
          options: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.StartConfigRulesEvaluation']['post']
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
      getPostXAmzTargetStarlingDoveServiceStartConfigRulesEvaluationMutationOptions<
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

export function getPostXAmzTargetStarlingDoveServiceStartConfigurationRecorderMutationKey() {
  return [
    '#X-Amz-Target=StarlingDoveService.StartConfigurationRecorder',
    '/#X-Amz-Target=StarlingDoveService.StartConfigurationRecorder',
    'POST',
  ] as const
}

export function getPostXAmzTargetStarlingDoveServiceStartConfigurationRecorderMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.StartConfigurationRecorder']['post']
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
          (typeof client)['#X-Amz-Target=StarlingDoveService.StartConfigurationRecorder']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.StartConfigurationRecorder']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.StartConfigurationRecorder']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStarlingDoveServiceStartConfigurationRecorderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StarlingDoveService.StartConfigurationRecorder'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostXAmzTargetStarlingDoveServiceStartConfigurationRecorder<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.StartConfigurationRecorder']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['#X-Amz-Target=StarlingDoveService.StartConfigurationRecorder']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.StartConfigurationRecorder']['post']
          >[0]
          options: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.StartConfigurationRecorder']['post']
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
      getPostXAmzTargetStarlingDoveServiceStartConfigurationRecorderMutationOptions<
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

export function getPostXAmzTargetStarlingDoveServiceStartRemediationExecutionMutationKey() {
  return [
    '#X-Amz-Target=StarlingDoveService.StartRemediationExecution',
    '/#X-Amz-Target=StarlingDoveService.StartRemediationExecution',
    'POST',
  ] as const
}

export function getPostXAmzTargetStarlingDoveServiceStartRemediationExecutionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.StartRemediationExecution']['post']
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
          (typeof client)['#X-Amz-Target=StarlingDoveService.StartRemediationExecution']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.StartRemediationExecution']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.StartRemediationExecution']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStarlingDoveServiceStartRemediationExecutionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StarlingDoveService.StartRemediationExecution'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostXAmzTargetStarlingDoveServiceStartRemediationExecution<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.StartRemediationExecution']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['#X-Amz-Target=StarlingDoveService.StartRemediationExecution']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.StartRemediationExecution']['post']
          >[0]
          options: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.StartRemediationExecution']['post']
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
      getPostXAmzTargetStarlingDoveServiceStartRemediationExecutionMutationOptions<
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

export function getPostXAmzTargetStarlingDoveServiceStartResourceEvaluationMutationKey() {
  return [
    '#X-Amz-Target=StarlingDoveService.StartResourceEvaluation',
    '/#X-Amz-Target=StarlingDoveService.StartResourceEvaluation',
    'POST',
  ] as const
}

export function getPostXAmzTargetStarlingDoveServiceStartResourceEvaluationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.StartResourceEvaluation']['post']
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
          (typeof client)['#X-Amz-Target=StarlingDoveService.StartResourceEvaluation']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.StartResourceEvaluation']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.StartResourceEvaluation']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStarlingDoveServiceStartResourceEvaluationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StarlingDoveService.StartResourceEvaluation'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostXAmzTargetStarlingDoveServiceStartResourceEvaluation<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.StartResourceEvaluation']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['#X-Amz-Target=StarlingDoveService.StartResourceEvaluation']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.StartResourceEvaluation']['post']
          >[0]
          options: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.StartResourceEvaluation']['post']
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
      getPostXAmzTargetStarlingDoveServiceStartResourceEvaluationMutationOptions<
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

export function getPostXAmzTargetStarlingDoveServiceStopConfigurationRecorderMutationKey() {
  return [
    '#X-Amz-Target=StarlingDoveService.StopConfigurationRecorder',
    '/#X-Amz-Target=StarlingDoveService.StopConfigurationRecorder',
    'POST',
  ] as const
}

export function getPostXAmzTargetStarlingDoveServiceStopConfigurationRecorderMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.StopConfigurationRecorder']['post']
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
          (typeof client)['#X-Amz-Target=StarlingDoveService.StopConfigurationRecorder']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.StopConfigurationRecorder']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.StopConfigurationRecorder']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStarlingDoveServiceStopConfigurationRecorderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StarlingDoveService.StopConfigurationRecorder'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostXAmzTargetStarlingDoveServiceStopConfigurationRecorder<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StarlingDoveService.StopConfigurationRecorder']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['#X-Amz-Target=StarlingDoveService.StopConfigurationRecorder']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.StopConfigurationRecorder']['post']
          >[0]
          options: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.StopConfigurationRecorder']['post']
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
      getPostXAmzTargetStarlingDoveServiceStopConfigurationRecorderMutationOptions<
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

export function getPostXAmzTargetStarlingDoveServiceTagResourceMutationKey() {
  return [
    '#X-Amz-Target=StarlingDoveService.TagResource',
    '/#X-Amz-Target=StarlingDoveService.TagResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetStarlingDoveServiceTagResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=StarlingDoveService.TagResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=StarlingDoveService.TagResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=StarlingDoveService.TagResource']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.TagResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStarlingDoveServiceTagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=StarlingDoveService.TagResource'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function injectPostXAmzTargetStarlingDoveServiceTagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=StarlingDoveService.TagResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['#X-Amz-Target=StarlingDoveService.TagResource']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.TagResource']['post']
          >[0]
          options: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.TagResource']['post']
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
    const mutationDefaults = getPostXAmzTargetStarlingDoveServiceTagResourceMutationOptions<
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

export function getPostXAmzTargetStarlingDoveServiceUntagResourceMutationKey() {
  return [
    '#X-Amz-Target=StarlingDoveService.UntagResource',
    '/#X-Amz-Target=StarlingDoveService.UntagResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetStarlingDoveServiceUntagResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=StarlingDoveService.UntagResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=StarlingDoveService.UntagResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.UntagResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StarlingDoveService.UntagResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStarlingDoveServiceUntagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=StarlingDoveService.UntagResource'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function injectPostXAmzTargetStarlingDoveServiceUntagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=StarlingDoveService.UntagResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['#X-Amz-Target=StarlingDoveService.UntagResource']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.UntagResource']['post']
          >[0]
          options: Parameters<
            (typeof client)['#X-Amz-Target=StarlingDoveService.UntagResource']['post']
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
    const mutationDefaults = getPostXAmzTargetStarlingDoveServiceUntagResourceMutationOptions<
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
