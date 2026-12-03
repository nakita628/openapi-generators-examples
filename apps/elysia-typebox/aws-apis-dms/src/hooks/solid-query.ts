import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getXAmzTargetAmazonDMSv20160101AddTagsToResourceKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.AddTagsToResource'] as const
}

export function getXAmzTargetAmazonDMSv20160101ApplyPendingMaintenanceActionKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.ApplyPendingMaintenanceAction'] as const
}

export function getXAmzTargetAmazonDMSv20160101BatchStartRecommendationsKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.BatchStartRecommendations'] as const
}

export function getXAmzTargetAmazonDMSv20160101CancelReplicationTaskAssessmentRunKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.CancelReplicationTaskAssessmentRun'] as const
}

export function getXAmzTargetAmazonDMSv20160101CreateEndpointKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.CreateEndpoint'] as const
}

export function getXAmzTargetAmazonDMSv20160101CreateEventSubscriptionKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.CreateEventSubscription'] as const
}

export function getXAmzTargetAmazonDMSv20160101CreateFleetAdvisorCollectorKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.CreateFleetAdvisorCollector'] as const
}

export function getXAmzTargetAmazonDMSv20160101CreateReplicationInstanceKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.CreateReplicationInstance'] as const
}

export function getXAmzTargetAmazonDMSv20160101CreateReplicationSubnetGroupKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.CreateReplicationSubnetGroup'] as const
}

export function getXAmzTargetAmazonDMSv20160101CreateReplicationTaskKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.CreateReplicationTask'] as const
}

export function getXAmzTargetAmazonDMSv20160101DeleteCertificateKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.DeleteCertificate'] as const
}

export function getXAmzTargetAmazonDMSv20160101DeleteConnectionKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.DeleteConnection'] as const
}

export function getXAmzTargetAmazonDMSv20160101DeleteEndpointKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.DeleteEndpoint'] as const
}

export function getXAmzTargetAmazonDMSv20160101DeleteEventSubscriptionKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.DeleteEventSubscription'] as const
}

export function getXAmzTargetAmazonDMSv20160101DeleteFleetAdvisorCollectorKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.DeleteFleetAdvisorCollector'] as const
}

export function getXAmzTargetAmazonDMSv20160101DeleteFleetAdvisorDatabasesKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.DeleteFleetAdvisorDatabases'] as const
}

export function getXAmzTargetAmazonDMSv20160101DeleteReplicationInstanceKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.DeleteReplicationInstance'] as const
}

export function getXAmzTargetAmazonDMSv20160101DeleteReplicationSubnetGroupKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.DeleteReplicationSubnetGroup'] as const
}

export function getXAmzTargetAmazonDMSv20160101DeleteReplicationTaskKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.DeleteReplicationTask'] as const
}

export function getXAmzTargetAmazonDMSv20160101DeleteReplicationTaskAssessmentRunKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.DeleteReplicationTaskAssessmentRun'] as const
}

export function getXAmzTargetAmazonDMSv20160101DescribeAccountAttributesKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.DescribeAccountAttributes'] as const
}

export function getXAmzTargetAmazonDMSv20160101DescribeApplicableIndividualAssessmentsKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.DescribeApplicableIndividualAssessments'] as const
}

export function getXAmzTargetAmazonDMSv20160101DescribeCertificatesKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.DescribeCertificates'] as const
}

export function getXAmzTargetAmazonDMSv20160101DescribeConnectionsKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.DescribeConnections'] as const
}

export function getXAmzTargetAmazonDMSv20160101DescribeEndpointSettingsKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.DescribeEndpointSettings'] as const
}

export function getXAmzTargetAmazonDMSv20160101DescribeEndpointTypesKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.DescribeEndpointTypes'] as const
}

export function getXAmzTargetAmazonDMSv20160101DescribeEndpointsKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.DescribeEndpoints'] as const
}

export function getXAmzTargetAmazonDMSv20160101DescribeEventCategoriesKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.DescribeEventCategories'] as const
}

export function getXAmzTargetAmazonDMSv20160101DescribeEventSubscriptionsKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.DescribeEventSubscriptions'] as const
}

export function getXAmzTargetAmazonDMSv20160101DescribeEventsKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.DescribeEvents'] as const
}

export function getXAmzTargetAmazonDMSv20160101DescribeFleetAdvisorCollectorsKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorCollectors'] as const
}

export function getXAmzTargetAmazonDMSv20160101DescribeFleetAdvisorDatabasesKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorDatabases'] as const
}

export function getXAmzTargetAmazonDMSv20160101DescribeFleetAdvisorLsaAnalysisKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorLsaAnalysis'] as const
}

export function getXAmzTargetAmazonDMSv20160101DescribeFleetAdvisorSchemaObjectSummaryKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorSchemaObjectSummary'] as const
}

export function getXAmzTargetAmazonDMSv20160101DescribeFleetAdvisorSchemasKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorSchemas'] as const
}

export function getXAmzTargetAmazonDMSv20160101DescribeOrderableReplicationInstancesKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.DescribeOrderableReplicationInstances'] as const
}

export function getXAmzTargetAmazonDMSv20160101DescribePendingMaintenanceActionsKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.DescribePendingMaintenanceActions'] as const
}

export function getXAmzTargetAmazonDMSv20160101DescribeRecommendationLimitationsKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.DescribeRecommendationLimitations'] as const
}

export function getXAmzTargetAmazonDMSv20160101DescribeRecommendationsKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.DescribeRecommendations'] as const
}

export function getXAmzTargetAmazonDMSv20160101DescribeRefreshSchemasStatusKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.DescribeRefreshSchemasStatus'] as const
}

export function getXAmzTargetAmazonDMSv20160101DescribeReplicationInstanceTaskLogsKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationInstanceTaskLogs'] as const
}

export function getXAmzTargetAmazonDMSv20160101DescribeReplicationInstancesKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationInstances'] as const
}

export function getXAmzTargetAmazonDMSv20160101DescribeReplicationSubnetGroupsKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationSubnetGroups'] as const
}

export function getXAmzTargetAmazonDMSv20160101DescribeReplicationTaskAssessmentResultsKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationTaskAssessmentResults'] as const
}

export function getXAmzTargetAmazonDMSv20160101DescribeReplicationTaskAssessmentRunsKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationTaskAssessmentRuns'] as const
}

export function getXAmzTargetAmazonDMSv20160101DescribeReplicationTaskIndividualAssessmentsKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationTaskIndividualAssessments'] as const
}

export function getXAmzTargetAmazonDMSv20160101DescribeReplicationTasksKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationTasks'] as const
}

export function getXAmzTargetAmazonDMSv20160101DescribeSchemasKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.DescribeSchemas'] as const
}

export function getXAmzTargetAmazonDMSv20160101DescribeTableStatisticsKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.DescribeTableStatistics'] as const
}

export function getXAmzTargetAmazonDMSv20160101ImportCertificateKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.ImportCertificate'] as const
}

export function getXAmzTargetAmazonDMSv20160101ListTagsForResourceKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.ListTagsForResource'] as const
}

export function getXAmzTargetAmazonDMSv20160101ModifyEndpointKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.ModifyEndpoint'] as const
}

export function getXAmzTargetAmazonDMSv20160101ModifyEventSubscriptionKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.ModifyEventSubscription'] as const
}

export function getXAmzTargetAmazonDMSv20160101ModifyReplicationInstanceKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.ModifyReplicationInstance'] as const
}

export function getXAmzTargetAmazonDMSv20160101ModifyReplicationSubnetGroupKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.ModifyReplicationSubnetGroup'] as const
}

export function getXAmzTargetAmazonDMSv20160101ModifyReplicationTaskKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.ModifyReplicationTask'] as const
}

export function getXAmzTargetAmazonDMSv20160101MoveReplicationTaskKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.MoveReplicationTask'] as const
}

export function getXAmzTargetAmazonDMSv20160101RebootReplicationInstanceKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.RebootReplicationInstance'] as const
}

export function getXAmzTargetAmazonDMSv20160101RefreshSchemasKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.RefreshSchemas'] as const
}

export function getXAmzTargetAmazonDMSv20160101ReloadTablesKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.ReloadTables'] as const
}

export function getXAmzTargetAmazonDMSv20160101RemoveTagsFromResourceKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.RemoveTagsFromResource'] as const
}

export function getXAmzTargetAmazonDMSv20160101RunFleetAdvisorLsaAnalysisKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.RunFleetAdvisorLsaAnalysis'] as const
}

export function getXAmzTargetAmazonDMSv20160101StartRecommendationsKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.StartRecommendations'] as const
}

export function getXAmzTargetAmazonDMSv20160101StartReplicationTaskKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.StartReplicationTask'] as const
}

export function getXAmzTargetAmazonDMSv20160101StartReplicationTaskAssessmentKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.StartReplicationTaskAssessment'] as const
}

export function getXAmzTargetAmazonDMSv20160101StartReplicationTaskAssessmentRunKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.StartReplicationTaskAssessmentRun'] as const
}

export function getXAmzTargetAmazonDMSv20160101StopReplicationTaskKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.StopReplicationTask'] as const
}

export function getXAmzTargetAmazonDMSv20160101TestConnectionKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.TestConnection'] as const
}

export function getXAmzTargetAmazonDMSv20160101UpdateSubscriptionsToEventBridgeKey() {
  return ['#X-Amz-Target=AmazonDMSv20160101.UpdateSubscriptionsToEventBridge'] as const
}

export function getPostXAmzTargetAmazonDMSv20160101AddTagsToResourceMutationKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.AddTagsToResource',
    '/#X-Amz-Target=AmazonDMSv20160101.AddTagsToResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonDMSv20160101AddTagsToResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.AddTagsToResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.AddTagsToResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.AddTagsToResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.AddTagsToResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonDMSv20160101AddTagsToResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonDMSv20160101.AddTagsToResource'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonDMSv20160101AddTagsToResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.AddTagsToResource']['post']>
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
                (typeof client)['#X-Amz-Target=AmazonDMSv20160101.AddTagsToResource']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.AddTagsToResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.AddTagsToResource']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonDMSv20160101AddTagsToResourceMutationOptions<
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

export function getPostXAmzTargetAmazonDMSv20160101ApplyPendingMaintenanceActionMutationKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.ApplyPendingMaintenanceAction',
    '/#X-Amz-Target=AmazonDMSv20160101.ApplyPendingMaintenanceAction',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonDMSv20160101ApplyPendingMaintenanceActionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.ApplyPendingMaintenanceAction']['post']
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
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.ApplyPendingMaintenanceAction']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.ApplyPendingMaintenanceAction']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.ApplyPendingMaintenanceAction']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonDMSv20160101ApplyPendingMaintenanceActionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonDMSv20160101.ApplyPendingMaintenanceAction'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonDMSv20160101ApplyPendingMaintenanceAction<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.ApplyPendingMaintenanceAction']['post']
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
                (typeof client)['#X-Amz-Target=AmazonDMSv20160101.ApplyPendingMaintenanceAction']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.ApplyPendingMaintenanceAction']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.ApplyPendingMaintenanceAction']['post']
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
      getPostXAmzTargetAmazonDMSv20160101ApplyPendingMaintenanceActionMutationOptions<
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

export function getPostXAmzTargetAmazonDMSv20160101BatchStartRecommendationsMutationKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.BatchStartRecommendations',
    '/#X-Amz-Target=AmazonDMSv20160101.BatchStartRecommendations',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonDMSv20160101BatchStartRecommendationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.BatchStartRecommendations']['post']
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
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.BatchStartRecommendations']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.BatchStartRecommendations']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.BatchStartRecommendations']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonDMSv20160101BatchStartRecommendationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonDMSv20160101.BatchStartRecommendations'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonDMSv20160101BatchStartRecommendations<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.BatchStartRecommendations']['post']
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
                (typeof client)['#X-Amz-Target=AmazonDMSv20160101.BatchStartRecommendations']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.BatchStartRecommendations']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.BatchStartRecommendations']['post']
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
      getPostXAmzTargetAmazonDMSv20160101BatchStartRecommendationsMutationOptions<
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

export function getPostXAmzTargetAmazonDMSv20160101CancelReplicationTaskAssessmentRunMutationKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.CancelReplicationTaskAssessmentRun',
    '/#X-Amz-Target=AmazonDMSv20160101.CancelReplicationTaskAssessmentRun',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonDMSv20160101CancelReplicationTaskAssessmentRunMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.CancelReplicationTaskAssessmentRun']['post']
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
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.CancelReplicationTaskAssessmentRun']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.CancelReplicationTaskAssessmentRun']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.CancelReplicationTaskAssessmentRun']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonDMSv20160101CancelReplicationTaskAssessmentRunMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonDMSv20160101.CancelReplicationTaskAssessmentRun'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonDMSv20160101CancelReplicationTaskAssessmentRun<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.CancelReplicationTaskAssessmentRun']['post']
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
                (typeof client)['#X-Amz-Target=AmazonDMSv20160101.CancelReplicationTaskAssessmentRun']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.CancelReplicationTaskAssessmentRun']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.CancelReplicationTaskAssessmentRun']['post']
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
      getPostXAmzTargetAmazonDMSv20160101CancelReplicationTaskAssessmentRunMutationOptions<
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

export function getPostXAmzTargetAmazonDMSv20160101CreateEndpointMutationKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.CreateEndpoint',
    '/#X-Amz-Target=AmazonDMSv20160101.CreateEndpoint',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonDMSv20160101CreateEndpointMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.CreateEndpoint']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.CreateEndpoint']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.CreateEndpoint']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.CreateEndpoint']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonDMSv20160101CreateEndpointMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonDMSv20160101.CreateEndpoint'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonDMSv20160101CreateEndpoint<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.CreateEndpoint']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.CreateEndpoint']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.CreateEndpoint']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.CreateEndpoint']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonDMSv20160101CreateEndpointMutationOptions<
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

export function getPostXAmzTargetAmazonDMSv20160101CreateEventSubscriptionMutationKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.CreateEventSubscription',
    '/#X-Amz-Target=AmazonDMSv20160101.CreateEventSubscription',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonDMSv20160101CreateEventSubscriptionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.CreateEventSubscription']['post']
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
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.CreateEventSubscription']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.CreateEventSubscription']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.CreateEventSubscription']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonDMSv20160101CreateEventSubscriptionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonDMSv20160101.CreateEventSubscription'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonDMSv20160101CreateEventSubscription<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.CreateEventSubscription']['post']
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
                (typeof client)['#X-Amz-Target=AmazonDMSv20160101.CreateEventSubscription']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.CreateEventSubscription']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.CreateEventSubscription']['post']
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
      getPostXAmzTargetAmazonDMSv20160101CreateEventSubscriptionMutationOptions<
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

export function getPostXAmzTargetAmazonDMSv20160101CreateFleetAdvisorCollectorMutationKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.CreateFleetAdvisorCollector',
    '/#X-Amz-Target=AmazonDMSv20160101.CreateFleetAdvisorCollector',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonDMSv20160101CreateFleetAdvisorCollectorMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.CreateFleetAdvisorCollector']['post']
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
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.CreateFleetAdvisorCollector']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.CreateFleetAdvisorCollector']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.CreateFleetAdvisorCollector']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonDMSv20160101CreateFleetAdvisorCollectorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonDMSv20160101.CreateFleetAdvisorCollector'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonDMSv20160101CreateFleetAdvisorCollector<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.CreateFleetAdvisorCollector']['post']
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
                (typeof client)['#X-Amz-Target=AmazonDMSv20160101.CreateFleetAdvisorCollector']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.CreateFleetAdvisorCollector']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.CreateFleetAdvisorCollector']['post']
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
      getPostXAmzTargetAmazonDMSv20160101CreateFleetAdvisorCollectorMutationOptions<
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

export function getPostXAmzTargetAmazonDMSv20160101CreateReplicationInstanceMutationKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.CreateReplicationInstance',
    '/#X-Amz-Target=AmazonDMSv20160101.CreateReplicationInstance',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonDMSv20160101CreateReplicationInstanceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.CreateReplicationInstance']['post']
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
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.CreateReplicationInstance']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.CreateReplicationInstance']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.CreateReplicationInstance']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonDMSv20160101CreateReplicationInstanceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonDMSv20160101.CreateReplicationInstance'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonDMSv20160101CreateReplicationInstance<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.CreateReplicationInstance']['post']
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
                (typeof client)['#X-Amz-Target=AmazonDMSv20160101.CreateReplicationInstance']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.CreateReplicationInstance']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.CreateReplicationInstance']['post']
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
      getPostXAmzTargetAmazonDMSv20160101CreateReplicationInstanceMutationOptions<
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

export function getPostXAmzTargetAmazonDMSv20160101CreateReplicationSubnetGroupMutationKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.CreateReplicationSubnetGroup',
    '/#X-Amz-Target=AmazonDMSv20160101.CreateReplicationSubnetGroup',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonDMSv20160101CreateReplicationSubnetGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.CreateReplicationSubnetGroup']['post']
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
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.CreateReplicationSubnetGroup']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.CreateReplicationSubnetGroup']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.CreateReplicationSubnetGroup']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonDMSv20160101CreateReplicationSubnetGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonDMSv20160101.CreateReplicationSubnetGroup'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonDMSv20160101CreateReplicationSubnetGroup<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.CreateReplicationSubnetGroup']['post']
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
                (typeof client)['#X-Amz-Target=AmazonDMSv20160101.CreateReplicationSubnetGroup']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.CreateReplicationSubnetGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.CreateReplicationSubnetGroup']['post']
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
      getPostXAmzTargetAmazonDMSv20160101CreateReplicationSubnetGroupMutationOptions<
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

export function getPostXAmzTargetAmazonDMSv20160101CreateReplicationTaskMutationKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.CreateReplicationTask',
    '/#X-Amz-Target=AmazonDMSv20160101.CreateReplicationTask',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonDMSv20160101CreateReplicationTaskMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.CreateReplicationTask']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.CreateReplicationTask']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.CreateReplicationTask']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.CreateReplicationTask']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonDMSv20160101CreateReplicationTaskMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonDMSv20160101.CreateReplicationTask'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonDMSv20160101CreateReplicationTask<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.CreateReplicationTask']['post']>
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
                (typeof client)['#X-Amz-Target=AmazonDMSv20160101.CreateReplicationTask']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.CreateReplicationTask']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.CreateReplicationTask']['post']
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
      getPostXAmzTargetAmazonDMSv20160101CreateReplicationTaskMutationOptions<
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

export function getPostXAmzTargetAmazonDMSv20160101DeleteCertificateMutationKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.DeleteCertificate',
    '/#X-Amz-Target=AmazonDMSv20160101.DeleteCertificate',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonDMSv20160101DeleteCertificateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteCertificate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteCertificate']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteCertificate']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteCertificate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonDMSv20160101DeleteCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonDMSv20160101.DeleteCertificate'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonDMSv20160101DeleteCertificate<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteCertificate']['post']>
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
                (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteCertificate']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteCertificate']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteCertificate']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonDMSv20160101DeleteCertificateMutationOptions<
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

export function getPostXAmzTargetAmazonDMSv20160101DeleteConnectionMutationKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.DeleteConnection',
    '/#X-Amz-Target=AmazonDMSv20160101.DeleteConnection',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonDMSv20160101DeleteConnectionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteConnection']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteConnection']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteConnection']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteConnection']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonDMSv20160101DeleteConnectionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonDMSv20160101.DeleteConnection'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonDMSv20160101DeleteConnection<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteConnection']['post']>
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
                (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteConnection']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteConnection']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteConnection']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonDMSv20160101DeleteConnectionMutationOptions<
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

export function getPostXAmzTargetAmazonDMSv20160101DeleteEndpointMutationKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.DeleteEndpoint',
    '/#X-Amz-Target=AmazonDMSv20160101.DeleteEndpoint',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonDMSv20160101DeleteEndpointMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteEndpoint']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteEndpoint']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteEndpoint']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteEndpoint']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonDMSv20160101DeleteEndpointMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonDMSv20160101.DeleteEndpoint'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonDMSv20160101DeleteEndpoint<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteEndpoint']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteEndpoint']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteEndpoint']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteEndpoint']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonDMSv20160101DeleteEndpointMutationOptions<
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

export function getPostXAmzTargetAmazonDMSv20160101DeleteEventSubscriptionMutationKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.DeleteEventSubscription',
    '/#X-Amz-Target=AmazonDMSv20160101.DeleteEventSubscription',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonDMSv20160101DeleteEventSubscriptionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteEventSubscription']['post']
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
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteEventSubscription']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteEventSubscription']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteEventSubscription']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonDMSv20160101DeleteEventSubscriptionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonDMSv20160101.DeleteEventSubscription'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonDMSv20160101DeleteEventSubscription<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteEventSubscription']['post']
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
                (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteEventSubscription']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteEventSubscription']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteEventSubscription']['post']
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
      getPostXAmzTargetAmazonDMSv20160101DeleteEventSubscriptionMutationOptions<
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

export function getPostXAmzTargetAmazonDMSv20160101DeleteFleetAdvisorCollectorMutationKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.DeleteFleetAdvisorCollector',
    '/#X-Amz-Target=AmazonDMSv20160101.DeleteFleetAdvisorCollector',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonDMSv20160101DeleteFleetAdvisorCollectorMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteFleetAdvisorCollector']['post']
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
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteFleetAdvisorCollector']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteFleetAdvisorCollector']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteFleetAdvisorCollector']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonDMSv20160101DeleteFleetAdvisorCollectorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonDMSv20160101.DeleteFleetAdvisorCollector'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonDMSv20160101DeleteFleetAdvisorCollector<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteFleetAdvisorCollector']['post']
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
                (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteFleetAdvisorCollector']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteFleetAdvisorCollector']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteFleetAdvisorCollector']['post']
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
      getPostXAmzTargetAmazonDMSv20160101DeleteFleetAdvisorCollectorMutationOptions<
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

export function getPostXAmzTargetAmazonDMSv20160101DeleteFleetAdvisorDatabasesMutationKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.DeleteFleetAdvisorDatabases',
    '/#X-Amz-Target=AmazonDMSv20160101.DeleteFleetAdvisorDatabases',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonDMSv20160101DeleteFleetAdvisorDatabasesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteFleetAdvisorDatabases']['post']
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
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteFleetAdvisorDatabases']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteFleetAdvisorDatabases']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteFleetAdvisorDatabases']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonDMSv20160101DeleteFleetAdvisorDatabasesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonDMSv20160101.DeleteFleetAdvisorDatabases'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonDMSv20160101DeleteFleetAdvisorDatabases<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteFleetAdvisorDatabases']['post']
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
                (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteFleetAdvisorDatabases']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteFleetAdvisorDatabases']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteFleetAdvisorDatabases']['post']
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
      getPostXAmzTargetAmazonDMSv20160101DeleteFleetAdvisorDatabasesMutationOptions<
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

export function getPostXAmzTargetAmazonDMSv20160101DeleteReplicationInstanceMutationKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.DeleteReplicationInstance',
    '/#X-Amz-Target=AmazonDMSv20160101.DeleteReplicationInstance',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonDMSv20160101DeleteReplicationInstanceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteReplicationInstance']['post']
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
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteReplicationInstance']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteReplicationInstance']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteReplicationInstance']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonDMSv20160101DeleteReplicationInstanceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonDMSv20160101.DeleteReplicationInstance'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonDMSv20160101DeleteReplicationInstance<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteReplicationInstance']['post']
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
                (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteReplicationInstance']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteReplicationInstance']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteReplicationInstance']['post']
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
      getPostXAmzTargetAmazonDMSv20160101DeleteReplicationInstanceMutationOptions<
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

export function getPostXAmzTargetAmazonDMSv20160101DeleteReplicationSubnetGroupMutationKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.DeleteReplicationSubnetGroup',
    '/#X-Amz-Target=AmazonDMSv20160101.DeleteReplicationSubnetGroup',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonDMSv20160101DeleteReplicationSubnetGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteReplicationSubnetGroup']['post']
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
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteReplicationSubnetGroup']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteReplicationSubnetGroup']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteReplicationSubnetGroup']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonDMSv20160101DeleteReplicationSubnetGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonDMSv20160101.DeleteReplicationSubnetGroup'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonDMSv20160101DeleteReplicationSubnetGroup<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteReplicationSubnetGroup']['post']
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
                (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteReplicationSubnetGroup']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteReplicationSubnetGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteReplicationSubnetGroup']['post']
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
      getPostXAmzTargetAmazonDMSv20160101DeleteReplicationSubnetGroupMutationOptions<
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

export function getPostXAmzTargetAmazonDMSv20160101DeleteReplicationTaskMutationKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.DeleteReplicationTask',
    '/#X-Amz-Target=AmazonDMSv20160101.DeleteReplicationTask',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonDMSv20160101DeleteReplicationTaskMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteReplicationTask']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteReplicationTask']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteReplicationTask']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteReplicationTask']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonDMSv20160101DeleteReplicationTaskMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonDMSv20160101.DeleteReplicationTask'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonDMSv20160101DeleteReplicationTask<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteReplicationTask']['post']>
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
                (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteReplicationTask']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteReplicationTask']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteReplicationTask']['post']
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
      getPostXAmzTargetAmazonDMSv20160101DeleteReplicationTaskMutationOptions<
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

export function getPostXAmzTargetAmazonDMSv20160101DeleteReplicationTaskAssessmentRunMutationKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.DeleteReplicationTaskAssessmentRun',
    '/#X-Amz-Target=AmazonDMSv20160101.DeleteReplicationTaskAssessmentRun',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonDMSv20160101DeleteReplicationTaskAssessmentRunMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteReplicationTaskAssessmentRun']['post']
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
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteReplicationTaskAssessmentRun']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteReplicationTaskAssessmentRun']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteReplicationTaskAssessmentRun']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonDMSv20160101DeleteReplicationTaskAssessmentRunMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonDMSv20160101.DeleteReplicationTaskAssessmentRun'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonDMSv20160101DeleteReplicationTaskAssessmentRun<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteReplicationTaskAssessmentRun']['post']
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
                (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteReplicationTaskAssessmentRun']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteReplicationTaskAssessmentRun']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DeleteReplicationTaskAssessmentRun']['post']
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
      getPostXAmzTargetAmazonDMSv20160101DeleteReplicationTaskAssessmentRunMutationOptions<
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

export function getPostXAmzTargetAmazonDMSv20160101DescribeAccountAttributesMutationKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.DescribeAccountAttributes',
    '/#X-Amz-Target=AmazonDMSv20160101.DescribeAccountAttributes',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonDMSv20160101DescribeAccountAttributesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeAccountAttributes']['post']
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
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeAccountAttributes']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeAccountAttributes']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeAccountAttributes']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonDMSv20160101DescribeAccountAttributesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonDMSv20160101.DescribeAccountAttributes'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonDMSv20160101DescribeAccountAttributes<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeAccountAttributes']['post']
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
                (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeAccountAttributes']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeAccountAttributes']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeAccountAttributes']['post']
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
      getPostXAmzTargetAmazonDMSv20160101DescribeAccountAttributesMutationOptions<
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

export function getPostXAmzTargetAmazonDMSv20160101DescribeApplicableIndividualAssessmentsMutationKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.DescribeApplicableIndividualAssessments',
    '/#X-Amz-Target=AmazonDMSv20160101.DescribeApplicableIndividualAssessments',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonDMSv20160101DescribeApplicableIndividualAssessmentsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeApplicableIndividualAssessments']['post']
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
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeApplicableIndividualAssessments']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeApplicableIndividualAssessments']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeApplicableIndividualAssessments']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAmazonDMSv20160101DescribeApplicableIndividualAssessmentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonDMSv20160101.DescribeApplicableIndividualAssessments'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonDMSv20160101DescribeApplicableIndividualAssessments<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeApplicableIndividualAssessments']['post']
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
                (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeApplicableIndividualAssessments']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeApplicableIndividualAssessments']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeApplicableIndividualAssessments']['post']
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
      getPostXAmzTargetAmazonDMSv20160101DescribeApplicableIndividualAssessmentsMutationOptions<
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

export function getPostXAmzTargetAmazonDMSv20160101DescribeCertificatesMutationKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.DescribeCertificates',
    '/#X-Amz-Target=AmazonDMSv20160101.DescribeCertificates',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonDMSv20160101DescribeCertificatesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeCertificates']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeCertificates']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeCertificates']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeCertificates']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonDMSv20160101DescribeCertificatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonDMSv20160101.DescribeCertificates'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonDMSv20160101DescribeCertificates<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeCertificates']['post']>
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
                (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeCertificates']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeCertificates']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeCertificates']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonDMSv20160101DescribeCertificatesMutationOptions<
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

export function getPostXAmzTargetAmazonDMSv20160101DescribeConnectionsMutationKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.DescribeConnections',
    '/#X-Amz-Target=AmazonDMSv20160101.DescribeConnections',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonDMSv20160101DescribeConnectionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeConnections']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeConnections']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeConnections']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeConnections']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonDMSv20160101DescribeConnectionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonDMSv20160101.DescribeConnections'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonDMSv20160101DescribeConnections<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeConnections']['post']>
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
                (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeConnections']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeConnections']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeConnections']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonDMSv20160101DescribeConnectionsMutationOptions<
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

export function getPostXAmzTargetAmazonDMSv20160101DescribeEndpointSettingsMutationKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.DescribeEndpointSettings',
    '/#X-Amz-Target=AmazonDMSv20160101.DescribeEndpointSettings',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonDMSv20160101DescribeEndpointSettingsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeEndpointSettings']['post']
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
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeEndpointSettings']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeEndpointSettings']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeEndpointSettings']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonDMSv20160101DescribeEndpointSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonDMSv20160101.DescribeEndpointSettings'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonDMSv20160101DescribeEndpointSettings<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeEndpointSettings']['post']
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
                (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeEndpointSettings']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeEndpointSettings']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeEndpointSettings']['post']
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
      getPostXAmzTargetAmazonDMSv20160101DescribeEndpointSettingsMutationOptions<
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

export function getPostXAmzTargetAmazonDMSv20160101DescribeEndpointTypesMutationKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.DescribeEndpointTypes',
    '/#X-Amz-Target=AmazonDMSv20160101.DescribeEndpointTypes',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonDMSv20160101DescribeEndpointTypesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeEndpointTypes']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeEndpointTypes']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeEndpointTypes']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeEndpointTypes']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonDMSv20160101DescribeEndpointTypesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonDMSv20160101.DescribeEndpointTypes'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonDMSv20160101DescribeEndpointTypes<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeEndpointTypes']['post']>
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
                (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeEndpointTypes']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeEndpointTypes']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeEndpointTypes']['post']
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
      getPostXAmzTargetAmazonDMSv20160101DescribeEndpointTypesMutationOptions<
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

export function getPostXAmzTargetAmazonDMSv20160101DescribeEndpointsMutationKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.DescribeEndpoints',
    '/#X-Amz-Target=AmazonDMSv20160101.DescribeEndpoints',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonDMSv20160101DescribeEndpointsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeEndpoints']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeEndpoints']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeEndpoints']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeEndpoints']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonDMSv20160101DescribeEndpointsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonDMSv20160101.DescribeEndpoints'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonDMSv20160101DescribeEndpoints<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeEndpoints']['post']>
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
                (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeEndpoints']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeEndpoints']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeEndpoints']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonDMSv20160101DescribeEndpointsMutationOptions<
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

export function getPostXAmzTargetAmazonDMSv20160101DescribeEventCategoriesMutationKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.DescribeEventCategories',
    '/#X-Amz-Target=AmazonDMSv20160101.DescribeEventCategories',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonDMSv20160101DescribeEventCategoriesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeEventCategories']['post']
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
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeEventCategories']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeEventCategories']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeEventCategories']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonDMSv20160101DescribeEventCategoriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonDMSv20160101.DescribeEventCategories'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonDMSv20160101DescribeEventCategories<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeEventCategories']['post']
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
                (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeEventCategories']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeEventCategories']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeEventCategories']['post']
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
      getPostXAmzTargetAmazonDMSv20160101DescribeEventCategoriesMutationOptions<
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

export function getPostXAmzTargetAmazonDMSv20160101DescribeEventSubscriptionsMutationKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.DescribeEventSubscriptions',
    '/#X-Amz-Target=AmazonDMSv20160101.DescribeEventSubscriptions',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonDMSv20160101DescribeEventSubscriptionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeEventSubscriptions']['post']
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
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeEventSubscriptions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeEventSubscriptions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeEventSubscriptions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonDMSv20160101DescribeEventSubscriptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonDMSv20160101.DescribeEventSubscriptions'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonDMSv20160101DescribeEventSubscriptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeEventSubscriptions']['post']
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
                (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeEventSubscriptions']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeEventSubscriptions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeEventSubscriptions']['post']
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
      getPostXAmzTargetAmazonDMSv20160101DescribeEventSubscriptionsMutationOptions<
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

export function getPostXAmzTargetAmazonDMSv20160101DescribeEventsMutationKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.DescribeEvents',
    '/#X-Amz-Target=AmazonDMSv20160101.DescribeEvents',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonDMSv20160101DescribeEventsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeEvents']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeEvents']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeEvents']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeEvents']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonDMSv20160101DescribeEventsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonDMSv20160101.DescribeEvents'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonDMSv20160101DescribeEvents<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeEvents']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeEvents']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeEvents']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeEvents']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonDMSv20160101DescribeEventsMutationOptions<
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

export function getPostXAmzTargetAmazonDMSv20160101DescribeFleetAdvisorCollectorsMutationKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorCollectors',
    '/#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorCollectors',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonDMSv20160101DescribeFleetAdvisorCollectorsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorCollectors']['post']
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
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorCollectors']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorCollectors']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorCollectors']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonDMSv20160101DescribeFleetAdvisorCollectorsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorCollectors'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonDMSv20160101DescribeFleetAdvisorCollectors<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorCollectors']['post']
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
                (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorCollectors']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorCollectors']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorCollectors']['post']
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
      getPostXAmzTargetAmazonDMSv20160101DescribeFleetAdvisorCollectorsMutationOptions<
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

export function getPostXAmzTargetAmazonDMSv20160101DescribeFleetAdvisorDatabasesMutationKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorDatabases',
    '/#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorDatabases',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonDMSv20160101DescribeFleetAdvisorDatabasesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorDatabases']['post']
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
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorDatabases']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorDatabases']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorDatabases']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonDMSv20160101DescribeFleetAdvisorDatabasesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorDatabases'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonDMSv20160101DescribeFleetAdvisorDatabases<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorDatabases']['post']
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
                (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorDatabases']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorDatabases']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorDatabases']['post']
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
      getPostXAmzTargetAmazonDMSv20160101DescribeFleetAdvisorDatabasesMutationOptions<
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

export function getPostXAmzTargetAmazonDMSv20160101DescribeFleetAdvisorLsaAnalysisMutationKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorLsaAnalysis',
    '/#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorLsaAnalysis',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonDMSv20160101DescribeFleetAdvisorLsaAnalysisMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorLsaAnalysis']['post']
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
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorLsaAnalysis']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorLsaAnalysis']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorLsaAnalysis']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonDMSv20160101DescribeFleetAdvisorLsaAnalysisMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorLsaAnalysis'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonDMSv20160101DescribeFleetAdvisorLsaAnalysis<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorLsaAnalysis']['post']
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
                (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorLsaAnalysis']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorLsaAnalysis']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorLsaAnalysis']['post']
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
      getPostXAmzTargetAmazonDMSv20160101DescribeFleetAdvisorLsaAnalysisMutationOptions<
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

export function getPostXAmzTargetAmazonDMSv20160101DescribeFleetAdvisorSchemaObjectSummaryMutationKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorSchemaObjectSummary',
    '/#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorSchemaObjectSummary',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonDMSv20160101DescribeFleetAdvisorSchemaObjectSummaryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorSchemaObjectSummary']['post']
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
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorSchemaObjectSummary']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorSchemaObjectSummary']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorSchemaObjectSummary']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAmazonDMSv20160101DescribeFleetAdvisorSchemaObjectSummaryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorSchemaObjectSummary'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonDMSv20160101DescribeFleetAdvisorSchemaObjectSummary<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorSchemaObjectSummary']['post']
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
                (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorSchemaObjectSummary']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorSchemaObjectSummary']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorSchemaObjectSummary']['post']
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
      getPostXAmzTargetAmazonDMSv20160101DescribeFleetAdvisorSchemaObjectSummaryMutationOptions<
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

export function getPostXAmzTargetAmazonDMSv20160101DescribeFleetAdvisorSchemasMutationKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorSchemas',
    '/#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorSchemas',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonDMSv20160101DescribeFleetAdvisorSchemasMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorSchemas']['post']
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
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorSchemas']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorSchemas']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorSchemas']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonDMSv20160101DescribeFleetAdvisorSchemasMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorSchemas'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonDMSv20160101DescribeFleetAdvisorSchemas<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorSchemas']['post']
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
                (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorSchemas']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorSchemas']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorSchemas']['post']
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
      getPostXAmzTargetAmazonDMSv20160101DescribeFleetAdvisorSchemasMutationOptions<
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

export function getPostXAmzTargetAmazonDMSv20160101DescribeOrderableReplicationInstancesMutationKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.DescribeOrderableReplicationInstances',
    '/#X-Amz-Target=AmazonDMSv20160101.DescribeOrderableReplicationInstances',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonDMSv20160101DescribeOrderableReplicationInstancesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeOrderableReplicationInstances']['post']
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
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeOrderableReplicationInstances']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeOrderableReplicationInstances']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeOrderableReplicationInstances']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAmazonDMSv20160101DescribeOrderableReplicationInstancesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonDMSv20160101.DescribeOrderableReplicationInstances'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonDMSv20160101DescribeOrderableReplicationInstances<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeOrderableReplicationInstances']['post']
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
                (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeOrderableReplicationInstances']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeOrderableReplicationInstances']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeOrderableReplicationInstances']['post']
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
      getPostXAmzTargetAmazonDMSv20160101DescribeOrderableReplicationInstancesMutationOptions<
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

export function getPostXAmzTargetAmazonDMSv20160101DescribePendingMaintenanceActionsMutationKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.DescribePendingMaintenanceActions',
    '/#X-Amz-Target=AmazonDMSv20160101.DescribePendingMaintenanceActions',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonDMSv20160101DescribePendingMaintenanceActionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribePendingMaintenanceActions']['post']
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
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribePendingMaintenanceActions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribePendingMaintenanceActions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribePendingMaintenanceActions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonDMSv20160101DescribePendingMaintenanceActionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonDMSv20160101.DescribePendingMaintenanceActions'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonDMSv20160101DescribePendingMaintenanceActions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribePendingMaintenanceActions']['post']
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
                (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribePendingMaintenanceActions']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribePendingMaintenanceActions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribePendingMaintenanceActions']['post']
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
      getPostXAmzTargetAmazonDMSv20160101DescribePendingMaintenanceActionsMutationOptions<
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

export function getPostXAmzTargetAmazonDMSv20160101DescribeRecommendationLimitationsMutationKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.DescribeRecommendationLimitations',
    '/#X-Amz-Target=AmazonDMSv20160101.DescribeRecommendationLimitations',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonDMSv20160101DescribeRecommendationLimitationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeRecommendationLimitations']['post']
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
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeRecommendationLimitations']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeRecommendationLimitations']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeRecommendationLimitations']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonDMSv20160101DescribeRecommendationLimitationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonDMSv20160101.DescribeRecommendationLimitations'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonDMSv20160101DescribeRecommendationLimitations<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeRecommendationLimitations']['post']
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
                (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeRecommendationLimitations']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeRecommendationLimitations']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeRecommendationLimitations']['post']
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
      getPostXAmzTargetAmazonDMSv20160101DescribeRecommendationLimitationsMutationOptions<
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

export function getPostXAmzTargetAmazonDMSv20160101DescribeRecommendationsMutationKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.DescribeRecommendations',
    '/#X-Amz-Target=AmazonDMSv20160101.DescribeRecommendations',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonDMSv20160101DescribeRecommendationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeRecommendations']['post']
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
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeRecommendations']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeRecommendations']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeRecommendations']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonDMSv20160101DescribeRecommendationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonDMSv20160101.DescribeRecommendations'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonDMSv20160101DescribeRecommendations<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeRecommendations']['post']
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
                (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeRecommendations']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeRecommendations']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeRecommendations']['post']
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
      getPostXAmzTargetAmazonDMSv20160101DescribeRecommendationsMutationOptions<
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

export function getPostXAmzTargetAmazonDMSv20160101DescribeRefreshSchemasStatusMutationKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.DescribeRefreshSchemasStatus',
    '/#X-Amz-Target=AmazonDMSv20160101.DescribeRefreshSchemasStatus',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonDMSv20160101DescribeRefreshSchemasStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeRefreshSchemasStatus']['post']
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
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeRefreshSchemasStatus']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeRefreshSchemasStatus']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeRefreshSchemasStatus']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonDMSv20160101DescribeRefreshSchemasStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonDMSv20160101.DescribeRefreshSchemasStatus'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonDMSv20160101DescribeRefreshSchemasStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeRefreshSchemasStatus']['post']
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
                (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeRefreshSchemasStatus']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeRefreshSchemasStatus']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeRefreshSchemasStatus']['post']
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
      getPostXAmzTargetAmazonDMSv20160101DescribeRefreshSchemasStatusMutationOptions<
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

export function getPostXAmzTargetAmazonDMSv20160101DescribeReplicationInstanceTaskLogsMutationKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationInstanceTaskLogs',
    '/#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationInstanceTaskLogs',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonDMSv20160101DescribeReplicationInstanceTaskLogsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationInstanceTaskLogs']['post']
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
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationInstanceTaskLogs']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationInstanceTaskLogs']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationInstanceTaskLogs']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAmazonDMSv20160101DescribeReplicationInstanceTaskLogsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationInstanceTaskLogs'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonDMSv20160101DescribeReplicationInstanceTaskLogs<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationInstanceTaskLogs']['post']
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
                (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationInstanceTaskLogs']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationInstanceTaskLogs']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationInstanceTaskLogs']['post']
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
      getPostXAmzTargetAmazonDMSv20160101DescribeReplicationInstanceTaskLogsMutationOptions<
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

export function getPostXAmzTargetAmazonDMSv20160101DescribeReplicationInstancesMutationKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationInstances',
    '/#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationInstances',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonDMSv20160101DescribeReplicationInstancesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationInstances']['post']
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
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationInstances']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationInstances']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationInstances']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonDMSv20160101DescribeReplicationInstancesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationInstances'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonDMSv20160101DescribeReplicationInstances<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationInstances']['post']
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
                (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationInstances']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationInstances']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationInstances']['post']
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
      getPostXAmzTargetAmazonDMSv20160101DescribeReplicationInstancesMutationOptions<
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

export function getPostXAmzTargetAmazonDMSv20160101DescribeReplicationSubnetGroupsMutationKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationSubnetGroups',
    '/#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationSubnetGroups',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonDMSv20160101DescribeReplicationSubnetGroupsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationSubnetGroups']['post']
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
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationSubnetGroups']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationSubnetGroups']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationSubnetGroups']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonDMSv20160101DescribeReplicationSubnetGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationSubnetGroups'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonDMSv20160101DescribeReplicationSubnetGroups<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationSubnetGroups']['post']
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
                (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationSubnetGroups']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationSubnetGroups']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationSubnetGroups']['post']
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
      getPostXAmzTargetAmazonDMSv20160101DescribeReplicationSubnetGroupsMutationOptions<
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

export function getPostXAmzTargetAmazonDMSv20160101DescribeReplicationTaskAssessmentResultsMutationKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationTaskAssessmentResults',
    '/#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationTaskAssessmentResults',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonDMSv20160101DescribeReplicationTaskAssessmentResultsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationTaskAssessmentResults']['post']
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
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationTaskAssessmentResults']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationTaskAssessmentResults']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationTaskAssessmentResults']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAmazonDMSv20160101DescribeReplicationTaskAssessmentResultsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationTaskAssessmentResults'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonDMSv20160101DescribeReplicationTaskAssessmentResults<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationTaskAssessmentResults']['post']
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
                (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationTaskAssessmentResults']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationTaskAssessmentResults']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationTaskAssessmentResults']['post']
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
      getPostXAmzTargetAmazonDMSv20160101DescribeReplicationTaskAssessmentResultsMutationOptions<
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

export function getPostXAmzTargetAmazonDMSv20160101DescribeReplicationTaskAssessmentRunsMutationKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationTaskAssessmentRuns',
    '/#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationTaskAssessmentRuns',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonDMSv20160101DescribeReplicationTaskAssessmentRunsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationTaskAssessmentRuns']['post']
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
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationTaskAssessmentRuns']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationTaskAssessmentRuns']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationTaskAssessmentRuns']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAmazonDMSv20160101DescribeReplicationTaskAssessmentRunsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationTaskAssessmentRuns'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonDMSv20160101DescribeReplicationTaskAssessmentRuns<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationTaskAssessmentRuns']['post']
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
                (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationTaskAssessmentRuns']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationTaskAssessmentRuns']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationTaskAssessmentRuns']['post']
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
      getPostXAmzTargetAmazonDMSv20160101DescribeReplicationTaskAssessmentRunsMutationOptions<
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

export function getPostXAmzTargetAmazonDMSv20160101DescribeReplicationTaskIndividualAssessmentsMutationKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationTaskIndividualAssessments',
    '/#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationTaskIndividualAssessments',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonDMSv20160101DescribeReplicationTaskIndividualAssessmentsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationTaskIndividualAssessments']['post']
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
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationTaskIndividualAssessments']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationTaskIndividualAssessments']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationTaskIndividualAssessments']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAmazonDMSv20160101DescribeReplicationTaskIndividualAssessmentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationTaskIndividualAssessments'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonDMSv20160101DescribeReplicationTaskIndividualAssessments<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationTaskIndividualAssessments']['post']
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
                (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationTaskIndividualAssessments']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationTaskIndividualAssessments']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationTaskIndividualAssessments']['post']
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
      getPostXAmzTargetAmazonDMSv20160101DescribeReplicationTaskIndividualAssessmentsMutationOptions<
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

export function getPostXAmzTargetAmazonDMSv20160101DescribeReplicationTasksMutationKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationTasks',
    '/#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationTasks',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonDMSv20160101DescribeReplicationTasksMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationTasks']['post']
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
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationTasks']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationTasks']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationTasks']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonDMSv20160101DescribeReplicationTasksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationTasks'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonDMSv20160101DescribeReplicationTasks<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationTasks']['post']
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
                (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationTasks']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationTasks']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationTasks']['post']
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
      getPostXAmzTargetAmazonDMSv20160101DescribeReplicationTasksMutationOptions<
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

export function getPostXAmzTargetAmazonDMSv20160101DescribeSchemasMutationKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.DescribeSchemas',
    '/#X-Amz-Target=AmazonDMSv20160101.DescribeSchemas',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonDMSv20160101DescribeSchemasMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeSchemas']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeSchemas']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeSchemas']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeSchemas']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonDMSv20160101DescribeSchemasMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonDMSv20160101.DescribeSchemas'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonDMSv20160101DescribeSchemas<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeSchemas']['post']>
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
                (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeSchemas']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeSchemas']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeSchemas']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonDMSv20160101DescribeSchemasMutationOptions<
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

export function getPostXAmzTargetAmazonDMSv20160101DescribeTableStatisticsMutationKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.DescribeTableStatistics',
    '/#X-Amz-Target=AmazonDMSv20160101.DescribeTableStatistics',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonDMSv20160101DescribeTableStatisticsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeTableStatistics']['post']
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
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeTableStatistics']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeTableStatistics']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeTableStatistics']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonDMSv20160101DescribeTableStatisticsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonDMSv20160101.DescribeTableStatistics'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonDMSv20160101DescribeTableStatistics<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeTableStatistics']['post']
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
                (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeTableStatistics']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeTableStatistics']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.DescribeTableStatistics']['post']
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
      getPostXAmzTargetAmazonDMSv20160101DescribeTableStatisticsMutationOptions<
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

export function getPostXAmzTargetAmazonDMSv20160101ImportCertificateMutationKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.ImportCertificate',
    '/#X-Amz-Target=AmazonDMSv20160101.ImportCertificate',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonDMSv20160101ImportCertificateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.ImportCertificate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.ImportCertificate']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.ImportCertificate']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.ImportCertificate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonDMSv20160101ImportCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonDMSv20160101.ImportCertificate'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonDMSv20160101ImportCertificate<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.ImportCertificate']['post']>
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
                (typeof client)['#X-Amz-Target=AmazonDMSv20160101.ImportCertificate']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.ImportCertificate']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.ImportCertificate']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonDMSv20160101ImportCertificateMutationOptions<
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

export function getPostXAmzTargetAmazonDMSv20160101ListTagsForResourceMutationKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.ListTagsForResource',
    '/#X-Amz-Target=AmazonDMSv20160101.ListTagsForResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonDMSv20160101ListTagsForResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.ListTagsForResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.ListTagsForResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.ListTagsForResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.ListTagsForResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonDMSv20160101ListTagsForResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonDMSv20160101.ListTagsForResource'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonDMSv20160101ListTagsForResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.ListTagsForResource']['post']>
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
                (typeof client)['#X-Amz-Target=AmazonDMSv20160101.ListTagsForResource']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.ListTagsForResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.ListTagsForResource']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonDMSv20160101ListTagsForResourceMutationOptions<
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

export function getPostXAmzTargetAmazonDMSv20160101ModifyEndpointMutationKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.ModifyEndpoint',
    '/#X-Amz-Target=AmazonDMSv20160101.ModifyEndpoint',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonDMSv20160101ModifyEndpointMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.ModifyEndpoint']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.ModifyEndpoint']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.ModifyEndpoint']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.ModifyEndpoint']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonDMSv20160101ModifyEndpointMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonDMSv20160101.ModifyEndpoint'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonDMSv20160101ModifyEndpoint<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.ModifyEndpoint']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.ModifyEndpoint']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.ModifyEndpoint']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.ModifyEndpoint']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonDMSv20160101ModifyEndpointMutationOptions<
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

export function getPostXAmzTargetAmazonDMSv20160101ModifyEventSubscriptionMutationKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.ModifyEventSubscription',
    '/#X-Amz-Target=AmazonDMSv20160101.ModifyEventSubscription',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonDMSv20160101ModifyEventSubscriptionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.ModifyEventSubscription']['post']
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
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.ModifyEventSubscription']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.ModifyEventSubscription']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.ModifyEventSubscription']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonDMSv20160101ModifyEventSubscriptionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonDMSv20160101.ModifyEventSubscription'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonDMSv20160101ModifyEventSubscription<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.ModifyEventSubscription']['post']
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
                (typeof client)['#X-Amz-Target=AmazonDMSv20160101.ModifyEventSubscription']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.ModifyEventSubscription']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.ModifyEventSubscription']['post']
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
      getPostXAmzTargetAmazonDMSv20160101ModifyEventSubscriptionMutationOptions<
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

export function getPostXAmzTargetAmazonDMSv20160101ModifyReplicationInstanceMutationKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.ModifyReplicationInstance',
    '/#X-Amz-Target=AmazonDMSv20160101.ModifyReplicationInstance',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonDMSv20160101ModifyReplicationInstanceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.ModifyReplicationInstance']['post']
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
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.ModifyReplicationInstance']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.ModifyReplicationInstance']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.ModifyReplicationInstance']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonDMSv20160101ModifyReplicationInstanceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonDMSv20160101.ModifyReplicationInstance'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonDMSv20160101ModifyReplicationInstance<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.ModifyReplicationInstance']['post']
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
                (typeof client)['#X-Amz-Target=AmazonDMSv20160101.ModifyReplicationInstance']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.ModifyReplicationInstance']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.ModifyReplicationInstance']['post']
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
      getPostXAmzTargetAmazonDMSv20160101ModifyReplicationInstanceMutationOptions<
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

export function getPostXAmzTargetAmazonDMSv20160101ModifyReplicationSubnetGroupMutationKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.ModifyReplicationSubnetGroup',
    '/#X-Amz-Target=AmazonDMSv20160101.ModifyReplicationSubnetGroup',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonDMSv20160101ModifyReplicationSubnetGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.ModifyReplicationSubnetGroup']['post']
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
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.ModifyReplicationSubnetGroup']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.ModifyReplicationSubnetGroup']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.ModifyReplicationSubnetGroup']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonDMSv20160101ModifyReplicationSubnetGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonDMSv20160101.ModifyReplicationSubnetGroup'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonDMSv20160101ModifyReplicationSubnetGroup<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.ModifyReplicationSubnetGroup']['post']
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
                (typeof client)['#X-Amz-Target=AmazonDMSv20160101.ModifyReplicationSubnetGroup']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.ModifyReplicationSubnetGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.ModifyReplicationSubnetGroup']['post']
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
      getPostXAmzTargetAmazonDMSv20160101ModifyReplicationSubnetGroupMutationOptions<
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

export function getPostXAmzTargetAmazonDMSv20160101ModifyReplicationTaskMutationKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.ModifyReplicationTask',
    '/#X-Amz-Target=AmazonDMSv20160101.ModifyReplicationTask',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonDMSv20160101ModifyReplicationTaskMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.ModifyReplicationTask']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.ModifyReplicationTask']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.ModifyReplicationTask']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.ModifyReplicationTask']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonDMSv20160101ModifyReplicationTaskMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonDMSv20160101.ModifyReplicationTask'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonDMSv20160101ModifyReplicationTask<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.ModifyReplicationTask']['post']>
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
                (typeof client)['#X-Amz-Target=AmazonDMSv20160101.ModifyReplicationTask']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.ModifyReplicationTask']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.ModifyReplicationTask']['post']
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
      getPostXAmzTargetAmazonDMSv20160101ModifyReplicationTaskMutationOptions<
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

export function getPostXAmzTargetAmazonDMSv20160101MoveReplicationTaskMutationKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.MoveReplicationTask',
    '/#X-Amz-Target=AmazonDMSv20160101.MoveReplicationTask',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonDMSv20160101MoveReplicationTaskMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.MoveReplicationTask']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.MoveReplicationTask']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.MoveReplicationTask']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.MoveReplicationTask']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonDMSv20160101MoveReplicationTaskMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonDMSv20160101.MoveReplicationTask'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonDMSv20160101MoveReplicationTask<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.MoveReplicationTask']['post']>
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
                (typeof client)['#X-Amz-Target=AmazonDMSv20160101.MoveReplicationTask']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.MoveReplicationTask']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.MoveReplicationTask']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonDMSv20160101MoveReplicationTaskMutationOptions<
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

export function getPostXAmzTargetAmazonDMSv20160101RebootReplicationInstanceMutationKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.RebootReplicationInstance',
    '/#X-Amz-Target=AmazonDMSv20160101.RebootReplicationInstance',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonDMSv20160101RebootReplicationInstanceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.RebootReplicationInstance']['post']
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
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.RebootReplicationInstance']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.RebootReplicationInstance']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.RebootReplicationInstance']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonDMSv20160101RebootReplicationInstanceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonDMSv20160101.RebootReplicationInstance'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonDMSv20160101RebootReplicationInstance<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.RebootReplicationInstance']['post']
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
                (typeof client)['#X-Amz-Target=AmazonDMSv20160101.RebootReplicationInstance']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.RebootReplicationInstance']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.RebootReplicationInstance']['post']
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
      getPostXAmzTargetAmazonDMSv20160101RebootReplicationInstanceMutationOptions<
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

export function getPostXAmzTargetAmazonDMSv20160101RefreshSchemasMutationKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.RefreshSchemas',
    '/#X-Amz-Target=AmazonDMSv20160101.RefreshSchemas',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonDMSv20160101RefreshSchemasMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.RefreshSchemas']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.RefreshSchemas']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.RefreshSchemas']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.RefreshSchemas']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonDMSv20160101RefreshSchemasMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonDMSv20160101.RefreshSchemas'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonDMSv20160101RefreshSchemas<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.RefreshSchemas']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.RefreshSchemas']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.RefreshSchemas']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.RefreshSchemas']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonDMSv20160101RefreshSchemasMutationOptions<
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

export function getPostXAmzTargetAmazonDMSv20160101ReloadTablesMutationKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.ReloadTables',
    '/#X-Amz-Target=AmazonDMSv20160101.ReloadTables',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonDMSv20160101ReloadTablesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.ReloadTables']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.ReloadTables']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.ReloadTables']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.ReloadTables']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonDMSv20160101ReloadTablesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonDMSv20160101.ReloadTables'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonDMSv20160101ReloadTables<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.ReloadTables']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.ReloadTables']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.ReloadTables']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.ReloadTables']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonDMSv20160101ReloadTablesMutationOptions<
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

export function getPostXAmzTargetAmazonDMSv20160101RemoveTagsFromResourceMutationKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.RemoveTagsFromResource',
    '/#X-Amz-Target=AmazonDMSv20160101.RemoveTagsFromResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonDMSv20160101RemoveTagsFromResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.RemoveTagsFromResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.RemoveTagsFromResource']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.RemoveTagsFromResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.RemoveTagsFromResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonDMSv20160101RemoveTagsFromResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonDMSv20160101.RemoveTagsFromResource'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonDMSv20160101RemoveTagsFromResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.RemoveTagsFromResource']['post']>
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
                (typeof client)['#X-Amz-Target=AmazonDMSv20160101.RemoveTagsFromResource']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.RemoveTagsFromResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.RemoveTagsFromResource']['post']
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
      getPostXAmzTargetAmazonDMSv20160101RemoveTagsFromResourceMutationOptions<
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

export function getPostXAmzTargetAmazonDMSv20160101RunFleetAdvisorLsaAnalysisMutationKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.RunFleetAdvisorLsaAnalysis',
    '/#X-Amz-Target=AmazonDMSv20160101.RunFleetAdvisorLsaAnalysis',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonDMSv20160101RunFleetAdvisorLsaAnalysisMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.RunFleetAdvisorLsaAnalysis']['post']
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
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.RunFleetAdvisorLsaAnalysis']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.RunFleetAdvisorLsaAnalysis']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.RunFleetAdvisorLsaAnalysis']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonDMSv20160101RunFleetAdvisorLsaAnalysisMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonDMSv20160101.RunFleetAdvisorLsaAnalysis'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonDMSv20160101RunFleetAdvisorLsaAnalysis<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.RunFleetAdvisorLsaAnalysis']['post']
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
                (typeof client)['#X-Amz-Target=AmazonDMSv20160101.RunFleetAdvisorLsaAnalysis']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.RunFleetAdvisorLsaAnalysis']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.RunFleetAdvisorLsaAnalysis']['post']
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
      getPostXAmzTargetAmazonDMSv20160101RunFleetAdvisorLsaAnalysisMutationOptions<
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

export function getPostXAmzTargetAmazonDMSv20160101StartRecommendationsMutationKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.StartRecommendations',
    '/#X-Amz-Target=AmazonDMSv20160101.StartRecommendations',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonDMSv20160101StartRecommendationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.StartRecommendations']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.StartRecommendations']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.StartRecommendations']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.StartRecommendations']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonDMSv20160101StartRecommendationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonDMSv20160101.StartRecommendations'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonDMSv20160101StartRecommendations<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.StartRecommendations']['post']>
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
                (typeof client)['#X-Amz-Target=AmazonDMSv20160101.StartRecommendations']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.StartRecommendations']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.StartRecommendations']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonDMSv20160101StartRecommendationsMutationOptions<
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

export function getPostXAmzTargetAmazonDMSv20160101StartReplicationTaskMutationKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.StartReplicationTask',
    '/#X-Amz-Target=AmazonDMSv20160101.StartReplicationTask',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonDMSv20160101StartReplicationTaskMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.StartReplicationTask']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.StartReplicationTask']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.StartReplicationTask']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.StartReplicationTask']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonDMSv20160101StartReplicationTaskMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonDMSv20160101.StartReplicationTask'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonDMSv20160101StartReplicationTask<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.StartReplicationTask']['post']>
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
                (typeof client)['#X-Amz-Target=AmazonDMSv20160101.StartReplicationTask']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.StartReplicationTask']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.StartReplicationTask']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonDMSv20160101StartReplicationTaskMutationOptions<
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

export function getPostXAmzTargetAmazonDMSv20160101StartReplicationTaskAssessmentMutationKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.StartReplicationTaskAssessment',
    '/#X-Amz-Target=AmazonDMSv20160101.StartReplicationTaskAssessment',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonDMSv20160101StartReplicationTaskAssessmentMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.StartReplicationTaskAssessment']['post']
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
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.StartReplicationTaskAssessment']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.StartReplicationTaskAssessment']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.StartReplicationTaskAssessment']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonDMSv20160101StartReplicationTaskAssessmentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonDMSv20160101.StartReplicationTaskAssessment'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonDMSv20160101StartReplicationTaskAssessment<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.StartReplicationTaskAssessment']['post']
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
                (typeof client)['#X-Amz-Target=AmazonDMSv20160101.StartReplicationTaskAssessment']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.StartReplicationTaskAssessment']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.StartReplicationTaskAssessment']['post']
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
      getPostXAmzTargetAmazonDMSv20160101StartReplicationTaskAssessmentMutationOptions<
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

export function getPostXAmzTargetAmazonDMSv20160101StartReplicationTaskAssessmentRunMutationKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.StartReplicationTaskAssessmentRun',
    '/#X-Amz-Target=AmazonDMSv20160101.StartReplicationTaskAssessmentRun',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonDMSv20160101StartReplicationTaskAssessmentRunMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.StartReplicationTaskAssessmentRun']['post']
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
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.StartReplicationTaskAssessmentRun']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.StartReplicationTaskAssessmentRun']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.StartReplicationTaskAssessmentRun']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonDMSv20160101StartReplicationTaskAssessmentRunMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonDMSv20160101.StartReplicationTaskAssessmentRun'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonDMSv20160101StartReplicationTaskAssessmentRun<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.StartReplicationTaskAssessmentRun']['post']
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
                (typeof client)['#X-Amz-Target=AmazonDMSv20160101.StartReplicationTaskAssessmentRun']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.StartReplicationTaskAssessmentRun']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.StartReplicationTaskAssessmentRun']['post']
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
      getPostXAmzTargetAmazonDMSv20160101StartReplicationTaskAssessmentRunMutationOptions<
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

export function getPostXAmzTargetAmazonDMSv20160101StopReplicationTaskMutationKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.StopReplicationTask',
    '/#X-Amz-Target=AmazonDMSv20160101.StopReplicationTask',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonDMSv20160101StopReplicationTaskMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.StopReplicationTask']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.StopReplicationTask']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.StopReplicationTask']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.StopReplicationTask']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonDMSv20160101StopReplicationTaskMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonDMSv20160101.StopReplicationTask'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonDMSv20160101StopReplicationTask<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.StopReplicationTask']['post']>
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
                (typeof client)['#X-Amz-Target=AmazonDMSv20160101.StopReplicationTask']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.StopReplicationTask']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.StopReplicationTask']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonDMSv20160101StopReplicationTaskMutationOptions<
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

export function getPostXAmzTargetAmazonDMSv20160101TestConnectionMutationKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.TestConnection',
    '/#X-Amz-Target=AmazonDMSv20160101.TestConnection',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonDMSv20160101TestConnectionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.TestConnection']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.TestConnection']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.TestConnection']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.TestConnection']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonDMSv20160101TestConnectionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AmazonDMSv20160101.TestConnection'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonDMSv20160101TestConnection<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.TestConnection']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AmazonDMSv20160101.TestConnection']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.TestConnection']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.TestConnection']['post']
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
    const mutationDefaults = getPostXAmzTargetAmazonDMSv20160101TestConnectionMutationOptions<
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

export function getPostXAmzTargetAmazonDMSv20160101UpdateSubscriptionsToEventBridgeMutationKey() {
  return [
    '#X-Amz-Target=AmazonDMSv20160101.UpdateSubscriptionsToEventBridge',
    '/#X-Amz-Target=AmazonDMSv20160101.UpdateSubscriptionsToEventBridge',
    'POST',
  ] as const
}

export function getPostXAmzTargetAmazonDMSv20160101UpdateSubscriptionsToEventBridgeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.UpdateSubscriptionsToEventBridge']['post']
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
          (typeof client)['#X-Amz-Target=AmazonDMSv20160101.UpdateSubscriptionsToEventBridge']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.UpdateSubscriptionsToEventBridge']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.UpdateSubscriptionsToEventBridge']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAmazonDMSv20160101UpdateSubscriptionsToEventBridgeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AmazonDMSv20160101.UpdateSubscriptionsToEventBridge'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAmazonDMSv20160101UpdateSubscriptionsToEventBridge<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AmazonDMSv20160101.UpdateSubscriptionsToEventBridge']['post']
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
                (typeof client)['#X-Amz-Target=AmazonDMSv20160101.UpdateSubscriptionsToEventBridge']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.UpdateSubscriptionsToEventBridge']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AmazonDMSv20160101.UpdateSubscriptionsToEventBridge']['post']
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
      getPostXAmzTargetAmazonDMSv20160101UpdateSubscriptionsToEventBridgeMutationOptions<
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
