import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getXAmzTargetAWSKendraFrontendServiceAssociateEntitiesToExperienceKey() {
  return ['#X-Amz-Target=AWSKendraFrontendService.AssociateEntitiesToExperience'] as const
}

export function getXAmzTargetAWSKendraFrontendServiceAssociatePersonasToEntitiesKey() {
  return ['#X-Amz-Target=AWSKendraFrontendService.AssociatePersonasToEntities'] as const
}

export function getXAmzTargetAWSKendraFrontendServiceBatchDeleteDocumentKey() {
  return ['#X-Amz-Target=AWSKendraFrontendService.BatchDeleteDocument'] as const
}

export function getXAmzTargetAWSKendraFrontendServiceBatchDeleteFeaturedResultsSetKey() {
  return ['#X-Amz-Target=AWSKendraFrontendService.BatchDeleteFeaturedResultsSet'] as const
}

export function getXAmzTargetAWSKendraFrontendServiceBatchGetDocumentStatusKey() {
  return ['#X-Amz-Target=AWSKendraFrontendService.BatchGetDocumentStatus'] as const
}

export function getXAmzTargetAWSKendraFrontendServiceBatchPutDocumentKey() {
  return ['#X-Amz-Target=AWSKendraFrontendService.BatchPutDocument'] as const
}

export function getXAmzTargetAWSKendraFrontendServiceClearQuerySuggestionsKey() {
  return ['#X-Amz-Target=AWSKendraFrontendService.ClearQuerySuggestions'] as const
}

export function getXAmzTargetAWSKendraFrontendServiceCreateAccessControlConfigurationKey() {
  return ['#X-Amz-Target=AWSKendraFrontendService.CreateAccessControlConfiguration'] as const
}

export function getXAmzTargetAWSKendraFrontendServiceCreateDataSourceKey() {
  return ['#X-Amz-Target=AWSKendraFrontendService.CreateDataSource'] as const
}

export function getXAmzTargetAWSKendraFrontendServiceCreateExperienceKey() {
  return ['#X-Amz-Target=AWSKendraFrontendService.CreateExperience'] as const
}

export function getXAmzTargetAWSKendraFrontendServiceCreateFaqKey() {
  return ['#X-Amz-Target=AWSKendraFrontendService.CreateFaq'] as const
}

export function getXAmzTargetAWSKendraFrontendServiceCreateFeaturedResultsSetKey() {
  return ['#X-Amz-Target=AWSKendraFrontendService.CreateFeaturedResultsSet'] as const
}

export function getXAmzTargetAWSKendraFrontendServiceCreateIndexKey() {
  return ['#X-Amz-Target=AWSKendraFrontendService.CreateIndex'] as const
}

export function getXAmzTargetAWSKendraFrontendServiceCreateQuerySuggestionsBlockListKey() {
  return ['#X-Amz-Target=AWSKendraFrontendService.CreateQuerySuggestionsBlockList'] as const
}

export function getXAmzTargetAWSKendraFrontendServiceCreateThesaurusKey() {
  return ['#X-Amz-Target=AWSKendraFrontendService.CreateThesaurus'] as const
}

export function getXAmzTargetAWSKendraFrontendServiceDeleteAccessControlConfigurationKey() {
  return ['#X-Amz-Target=AWSKendraFrontendService.DeleteAccessControlConfiguration'] as const
}

export function getXAmzTargetAWSKendraFrontendServiceDeleteDataSourceKey() {
  return ['#X-Amz-Target=AWSKendraFrontendService.DeleteDataSource'] as const
}

export function getXAmzTargetAWSKendraFrontendServiceDeleteExperienceKey() {
  return ['#X-Amz-Target=AWSKendraFrontendService.DeleteExperience'] as const
}

export function getXAmzTargetAWSKendraFrontendServiceDeleteFaqKey() {
  return ['#X-Amz-Target=AWSKendraFrontendService.DeleteFaq'] as const
}

export function getXAmzTargetAWSKendraFrontendServiceDeleteIndexKey() {
  return ['#X-Amz-Target=AWSKendraFrontendService.DeleteIndex'] as const
}

export function getXAmzTargetAWSKendraFrontendServiceDeletePrincipalMappingKey() {
  return ['#X-Amz-Target=AWSKendraFrontendService.DeletePrincipalMapping'] as const
}

export function getXAmzTargetAWSKendraFrontendServiceDeleteQuerySuggestionsBlockListKey() {
  return ['#X-Amz-Target=AWSKendraFrontendService.DeleteQuerySuggestionsBlockList'] as const
}

export function getXAmzTargetAWSKendraFrontendServiceDeleteThesaurusKey() {
  return ['#X-Amz-Target=AWSKendraFrontendService.DeleteThesaurus'] as const
}

export function getXAmzTargetAWSKendraFrontendServiceDescribeAccessControlConfigurationKey() {
  return ['#X-Amz-Target=AWSKendraFrontendService.DescribeAccessControlConfiguration'] as const
}

export function getXAmzTargetAWSKendraFrontendServiceDescribeDataSourceKey() {
  return ['#X-Amz-Target=AWSKendraFrontendService.DescribeDataSource'] as const
}

export function getXAmzTargetAWSKendraFrontendServiceDescribeExperienceKey() {
  return ['#X-Amz-Target=AWSKendraFrontendService.DescribeExperience'] as const
}

export function getXAmzTargetAWSKendraFrontendServiceDescribeFaqKey() {
  return ['#X-Amz-Target=AWSKendraFrontendService.DescribeFaq'] as const
}

export function getXAmzTargetAWSKendraFrontendServiceDescribeFeaturedResultsSetKey() {
  return ['#X-Amz-Target=AWSKendraFrontendService.DescribeFeaturedResultsSet'] as const
}

export function getXAmzTargetAWSKendraFrontendServiceDescribeIndexKey() {
  return ['#X-Amz-Target=AWSKendraFrontendService.DescribeIndex'] as const
}

export function getXAmzTargetAWSKendraFrontendServiceDescribePrincipalMappingKey() {
  return ['#X-Amz-Target=AWSKendraFrontendService.DescribePrincipalMapping'] as const
}

export function getXAmzTargetAWSKendraFrontendServiceDescribeQuerySuggestionsBlockListKey() {
  return ['#X-Amz-Target=AWSKendraFrontendService.DescribeQuerySuggestionsBlockList'] as const
}

export function getXAmzTargetAWSKendraFrontendServiceDescribeQuerySuggestionsConfigKey() {
  return ['#X-Amz-Target=AWSKendraFrontendService.DescribeQuerySuggestionsConfig'] as const
}

export function getXAmzTargetAWSKendraFrontendServiceDescribeThesaurusKey() {
  return ['#X-Amz-Target=AWSKendraFrontendService.DescribeThesaurus'] as const
}

export function getXAmzTargetAWSKendraFrontendServiceDisassociateEntitiesFromExperienceKey() {
  return ['#X-Amz-Target=AWSKendraFrontendService.DisassociateEntitiesFromExperience'] as const
}

export function getXAmzTargetAWSKendraFrontendServiceDisassociatePersonasFromEntitiesKey() {
  return ['#X-Amz-Target=AWSKendraFrontendService.DisassociatePersonasFromEntities'] as const
}

export function getXAmzTargetAWSKendraFrontendServiceGetQuerySuggestionsKey() {
  return ['#X-Amz-Target=AWSKendraFrontendService.GetQuerySuggestions'] as const
}

export function getXAmzTargetAWSKendraFrontendServiceGetSnapshotsKey() {
  return ['#X-Amz-Target=AWSKendraFrontendService.GetSnapshots'] as const
}

export function getXAmzTargetAWSKendraFrontendServiceListAccessControlConfigurationsKey() {
  return ['#X-Amz-Target=AWSKendraFrontendService.ListAccessControlConfigurations'] as const
}

export function getXAmzTargetAWSKendraFrontendServiceListDataSourceSyncJobsKey() {
  return ['#X-Amz-Target=AWSKendraFrontendService.ListDataSourceSyncJobs'] as const
}

export function getXAmzTargetAWSKendraFrontendServiceListDataSourcesKey() {
  return ['#X-Amz-Target=AWSKendraFrontendService.ListDataSources'] as const
}

export function getXAmzTargetAWSKendraFrontendServiceListEntityPersonasKey() {
  return ['#X-Amz-Target=AWSKendraFrontendService.ListEntityPersonas'] as const
}

export function getXAmzTargetAWSKendraFrontendServiceListExperienceEntitiesKey() {
  return ['#X-Amz-Target=AWSKendraFrontendService.ListExperienceEntities'] as const
}

export function getXAmzTargetAWSKendraFrontendServiceListExperiencesKey() {
  return ['#X-Amz-Target=AWSKendraFrontendService.ListExperiences'] as const
}

export function getXAmzTargetAWSKendraFrontendServiceListFaqsKey() {
  return ['#X-Amz-Target=AWSKendraFrontendService.ListFaqs'] as const
}

export function getXAmzTargetAWSKendraFrontendServiceListFeaturedResultsSetsKey() {
  return ['#X-Amz-Target=AWSKendraFrontendService.ListFeaturedResultsSets'] as const
}

export function getXAmzTargetAWSKendraFrontendServiceListGroupsOlderThanOrderingIdKey() {
  return ['#X-Amz-Target=AWSKendraFrontendService.ListGroupsOlderThanOrderingId'] as const
}

export function getXAmzTargetAWSKendraFrontendServiceListIndicesKey() {
  return ['#X-Amz-Target=AWSKendraFrontendService.ListIndices'] as const
}

export function getXAmzTargetAWSKendraFrontendServiceListQuerySuggestionsBlockListsKey() {
  return ['#X-Amz-Target=AWSKendraFrontendService.ListQuerySuggestionsBlockLists'] as const
}

export function getXAmzTargetAWSKendraFrontendServiceListTagsForResourceKey() {
  return ['#X-Amz-Target=AWSKendraFrontendService.ListTagsForResource'] as const
}

export function getXAmzTargetAWSKendraFrontendServiceListThesauriKey() {
  return ['#X-Amz-Target=AWSKendraFrontendService.ListThesauri'] as const
}

export function getXAmzTargetAWSKendraFrontendServicePutPrincipalMappingKey() {
  return ['#X-Amz-Target=AWSKendraFrontendService.PutPrincipalMapping'] as const
}

export function getXAmzTargetAWSKendraFrontendServiceQueryKey() {
  return ['#X-Amz-Target=AWSKendraFrontendService.Query'] as const
}

export function getXAmzTargetAWSKendraFrontendServiceStartDataSourceSyncJobKey() {
  return ['#X-Amz-Target=AWSKendraFrontendService.StartDataSourceSyncJob'] as const
}

export function getXAmzTargetAWSKendraFrontendServiceStopDataSourceSyncJobKey() {
  return ['#X-Amz-Target=AWSKendraFrontendService.StopDataSourceSyncJob'] as const
}

export function getXAmzTargetAWSKendraFrontendServiceSubmitFeedbackKey() {
  return ['#X-Amz-Target=AWSKendraFrontendService.SubmitFeedback'] as const
}

export function getXAmzTargetAWSKendraFrontendServiceTagResourceKey() {
  return ['#X-Amz-Target=AWSKendraFrontendService.TagResource'] as const
}

export function getXAmzTargetAWSKendraFrontendServiceUntagResourceKey() {
  return ['#X-Amz-Target=AWSKendraFrontendService.UntagResource'] as const
}

export function getXAmzTargetAWSKendraFrontendServiceUpdateAccessControlConfigurationKey() {
  return ['#X-Amz-Target=AWSKendraFrontendService.UpdateAccessControlConfiguration'] as const
}

export function getXAmzTargetAWSKendraFrontendServiceUpdateDataSourceKey() {
  return ['#X-Amz-Target=AWSKendraFrontendService.UpdateDataSource'] as const
}

export function getXAmzTargetAWSKendraFrontendServiceUpdateExperienceKey() {
  return ['#X-Amz-Target=AWSKendraFrontendService.UpdateExperience'] as const
}

export function getXAmzTargetAWSKendraFrontendServiceUpdateFeaturedResultsSetKey() {
  return ['#X-Amz-Target=AWSKendraFrontendService.UpdateFeaturedResultsSet'] as const
}

export function getXAmzTargetAWSKendraFrontendServiceUpdateIndexKey() {
  return ['#X-Amz-Target=AWSKendraFrontendService.UpdateIndex'] as const
}

export function getXAmzTargetAWSKendraFrontendServiceUpdateQuerySuggestionsBlockListKey() {
  return ['#X-Amz-Target=AWSKendraFrontendService.UpdateQuerySuggestionsBlockList'] as const
}

export function getXAmzTargetAWSKendraFrontendServiceUpdateQuerySuggestionsConfigKey() {
  return ['#X-Amz-Target=AWSKendraFrontendService.UpdateQuerySuggestionsConfig'] as const
}

export function getXAmzTargetAWSKendraFrontendServiceUpdateThesaurusKey() {
  return ['#X-Amz-Target=AWSKendraFrontendService.UpdateThesaurus'] as const
}

export function getPostXAmzTargetAWSKendraFrontendServiceAssociateEntitiesToExperienceMutationKey() {
  return [
    '#X-Amz-Target=AWSKendraFrontendService.AssociateEntitiesToExperience',
    '/#X-Amz-Target=AWSKendraFrontendService.AssociateEntitiesToExperience',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSKendraFrontendServiceAssociateEntitiesToExperienceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.AssociateEntitiesToExperience']['post']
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
          (typeof client)['#X-Amz-Target=AWSKendraFrontendService.AssociateEntitiesToExperience']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.AssociateEntitiesToExperience']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.AssociateEntitiesToExperience']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSKendraFrontendServiceAssociateEntitiesToExperienceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSKendraFrontendService.AssociateEntitiesToExperience'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSKendraFrontendServiceAssociateEntitiesToExperience<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.AssociateEntitiesToExperience']['post']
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
                (typeof client)['#X-Amz-Target=AWSKendraFrontendService.AssociateEntitiesToExperience']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSKendraFrontendService.AssociateEntitiesToExperience']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSKendraFrontendService.AssociateEntitiesToExperience']['post']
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
      getPostXAmzTargetAWSKendraFrontendServiceAssociateEntitiesToExperienceMutationOptions<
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

export function getPostXAmzTargetAWSKendraFrontendServiceAssociatePersonasToEntitiesMutationKey() {
  return [
    '#X-Amz-Target=AWSKendraFrontendService.AssociatePersonasToEntities',
    '/#X-Amz-Target=AWSKendraFrontendService.AssociatePersonasToEntities',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSKendraFrontendServiceAssociatePersonasToEntitiesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.AssociatePersonasToEntities']['post']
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
          (typeof client)['#X-Amz-Target=AWSKendraFrontendService.AssociatePersonasToEntities']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.AssociatePersonasToEntities']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.AssociatePersonasToEntities']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSKendraFrontendServiceAssociatePersonasToEntitiesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSKendraFrontendService.AssociatePersonasToEntities'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSKendraFrontendServiceAssociatePersonasToEntities<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.AssociatePersonasToEntities']['post']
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
                (typeof client)['#X-Amz-Target=AWSKendraFrontendService.AssociatePersonasToEntities']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSKendraFrontendService.AssociatePersonasToEntities']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSKendraFrontendService.AssociatePersonasToEntities']['post']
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
      getPostXAmzTargetAWSKendraFrontendServiceAssociatePersonasToEntitiesMutationOptions<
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

export function getPostXAmzTargetAWSKendraFrontendServiceBatchDeleteDocumentMutationKey() {
  return [
    '#X-Amz-Target=AWSKendraFrontendService.BatchDeleteDocument',
    '/#X-Amz-Target=AWSKendraFrontendService.BatchDeleteDocument',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSKendraFrontendServiceBatchDeleteDocumentMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.BatchDeleteDocument']['post']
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
          (typeof client)['#X-Amz-Target=AWSKendraFrontendService.BatchDeleteDocument']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.BatchDeleteDocument']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.BatchDeleteDocument']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSKendraFrontendServiceBatchDeleteDocumentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSKendraFrontendService.BatchDeleteDocument'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSKendraFrontendServiceBatchDeleteDocument<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.BatchDeleteDocument']['post']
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
                (typeof client)['#X-Amz-Target=AWSKendraFrontendService.BatchDeleteDocument']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSKendraFrontendService.BatchDeleteDocument']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSKendraFrontendService.BatchDeleteDocument']['post']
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
      getPostXAmzTargetAWSKendraFrontendServiceBatchDeleteDocumentMutationOptions<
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

export function getPostXAmzTargetAWSKendraFrontendServiceBatchDeleteFeaturedResultsSetMutationKey() {
  return [
    '#X-Amz-Target=AWSKendraFrontendService.BatchDeleteFeaturedResultsSet',
    '/#X-Amz-Target=AWSKendraFrontendService.BatchDeleteFeaturedResultsSet',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSKendraFrontendServiceBatchDeleteFeaturedResultsSetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.BatchDeleteFeaturedResultsSet']['post']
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
          (typeof client)['#X-Amz-Target=AWSKendraFrontendService.BatchDeleteFeaturedResultsSet']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.BatchDeleteFeaturedResultsSet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.BatchDeleteFeaturedResultsSet']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSKendraFrontendServiceBatchDeleteFeaturedResultsSetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSKendraFrontendService.BatchDeleteFeaturedResultsSet'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSKendraFrontendServiceBatchDeleteFeaturedResultsSet<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.BatchDeleteFeaturedResultsSet']['post']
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
                (typeof client)['#X-Amz-Target=AWSKendraFrontendService.BatchDeleteFeaturedResultsSet']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSKendraFrontendService.BatchDeleteFeaturedResultsSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSKendraFrontendService.BatchDeleteFeaturedResultsSet']['post']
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
      getPostXAmzTargetAWSKendraFrontendServiceBatchDeleteFeaturedResultsSetMutationOptions<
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

export function getPostXAmzTargetAWSKendraFrontendServiceBatchGetDocumentStatusMutationKey() {
  return [
    '#X-Amz-Target=AWSKendraFrontendService.BatchGetDocumentStatus',
    '/#X-Amz-Target=AWSKendraFrontendService.BatchGetDocumentStatus',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSKendraFrontendServiceBatchGetDocumentStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.BatchGetDocumentStatus']['post']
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
          (typeof client)['#X-Amz-Target=AWSKendraFrontendService.BatchGetDocumentStatus']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.BatchGetDocumentStatus']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.BatchGetDocumentStatus']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSKendraFrontendServiceBatchGetDocumentStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSKendraFrontendService.BatchGetDocumentStatus'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSKendraFrontendServiceBatchGetDocumentStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.BatchGetDocumentStatus']['post']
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
                (typeof client)['#X-Amz-Target=AWSKendraFrontendService.BatchGetDocumentStatus']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSKendraFrontendService.BatchGetDocumentStatus']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSKendraFrontendService.BatchGetDocumentStatus']['post']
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
      getPostXAmzTargetAWSKendraFrontendServiceBatchGetDocumentStatusMutationOptions<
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

export function getPostXAmzTargetAWSKendraFrontendServiceBatchPutDocumentMutationKey() {
  return [
    '#X-Amz-Target=AWSKendraFrontendService.BatchPutDocument',
    '/#X-Amz-Target=AWSKendraFrontendService.BatchPutDocument',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSKendraFrontendServiceBatchPutDocumentMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSKendraFrontendService.BatchPutDocument']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSKendraFrontendService.BatchPutDocument']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.BatchPutDocument']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.BatchPutDocument']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSKendraFrontendServiceBatchPutDocumentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSKendraFrontendService.BatchPutDocument'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSKendraFrontendServiceBatchPutDocument<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSKendraFrontendService.BatchPutDocument']['post']>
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
                (typeof client)['#X-Amz-Target=AWSKendraFrontendService.BatchPutDocument']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSKendraFrontendService.BatchPutDocument']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSKendraFrontendService.BatchPutDocument']['post']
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
      getPostXAmzTargetAWSKendraFrontendServiceBatchPutDocumentMutationOptions<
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

export function getPostXAmzTargetAWSKendraFrontendServiceClearQuerySuggestionsMutationKey() {
  return [
    '#X-Amz-Target=AWSKendraFrontendService.ClearQuerySuggestions',
    '/#X-Amz-Target=AWSKendraFrontendService.ClearQuerySuggestions',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSKendraFrontendServiceClearQuerySuggestionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.ClearQuerySuggestions']['post']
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
          (typeof client)['#X-Amz-Target=AWSKendraFrontendService.ClearQuerySuggestions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.ClearQuerySuggestions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.ClearQuerySuggestions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSKendraFrontendServiceClearQuerySuggestionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSKendraFrontendService.ClearQuerySuggestions'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSKendraFrontendServiceClearQuerySuggestions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.ClearQuerySuggestions']['post']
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
                (typeof client)['#X-Amz-Target=AWSKendraFrontendService.ClearQuerySuggestions']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSKendraFrontendService.ClearQuerySuggestions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSKendraFrontendService.ClearQuerySuggestions']['post']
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
      getPostXAmzTargetAWSKendraFrontendServiceClearQuerySuggestionsMutationOptions<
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

export function getPostXAmzTargetAWSKendraFrontendServiceCreateAccessControlConfigurationMutationKey() {
  return [
    '#X-Amz-Target=AWSKendraFrontendService.CreateAccessControlConfiguration',
    '/#X-Amz-Target=AWSKendraFrontendService.CreateAccessControlConfiguration',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSKendraFrontendServiceCreateAccessControlConfigurationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.CreateAccessControlConfiguration']['post']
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
          (typeof client)['#X-Amz-Target=AWSKendraFrontendService.CreateAccessControlConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.CreateAccessControlConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.CreateAccessControlConfiguration']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSKendraFrontendServiceCreateAccessControlConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSKendraFrontendService.CreateAccessControlConfiguration'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSKendraFrontendServiceCreateAccessControlConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.CreateAccessControlConfiguration']['post']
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
                (typeof client)['#X-Amz-Target=AWSKendraFrontendService.CreateAccessControlConfiguration']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSKendraFrontendService.CreateAccessControlConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSKendraFrontendService.CreateAccessControlConfiguration']['post']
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
      getPostXAmzTargetAWSKendraFrontendServiceCreateAccessControlConfigurationMutationOptions<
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

export function getPostXAmzTargetAWSKendraFrontendServiceCreateDataSourceMutationKey() {
  return [
    '#X-Amz-Target=AWSKendraFrontendService.CreateDataSource',
    '/#X-Amz-Target=AWSKendraFrontendService.CreateDataSource',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSKendraFrontendServiceCreateDataSourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSKendraFrontendService.CreateDataSource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSKendraFrontendService.CreateDataSource']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.CreateDataSource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.CreateDataSource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSKendraFrontendServiceCreateDataSourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSKendraFrontendService.CreateDataSource'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSKendraFrontendServiceCreateDataSource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSKendraFrontendService.CreateDataSource']['post']>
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
                (typeof client)['#X-Amz-Target=AWSKendraFrontendService.CreateDataSource']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSKendraFrontendService.CreateDataSource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSKendraFrontendService.CreateDataSource']['post']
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
      getPostXAmzTargetAWSKendraFrontendServiceCreateDataSourceMutationOptions<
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

export function getPostXAmzTargetAWSKendraFrontendServiceCreateExperienceMutationKey() {
  return [
    '#X-Amz-Target=AWSKendraFrontendService.CreateExperience',
    '/#X-Amz-Target=AWSKendraFrontendService.CreateExperience',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSKendraFrontendServiceCreateExperienceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSKendraFrontendService.CreateExperience']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSKendraFrontendService.CreateExperience']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.CreateExperience']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.CreateExperience']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSKendraFrontendServiceCreateExperienceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSKendraFrontendService.CreateExperience'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSKendraFrontendServiceCreateExperience<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSKendraFrontendService.CreateExperience']['post']>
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
                (typeof client)['#X-Amz-Target=AWSKendraFrontendService.CreateExperience']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSKendraFrontendService.CreateExperience']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSKendraFrontendService.CreateExperience']['post']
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
      getPostXAmzTargetAWSKendraFrontendServiceCreateExperienceMutationOptions<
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

export function getPostXAmzTargetAWSKendraFrontendServiceCreateFaqMutationKey() {
  return [
    '#X-Amz-Target=AWSKendraFrontendService.CreateFaq',
    '/#X-Amz-Target=AWSKendraFrontendService.CreateFaq',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSKendraFrontendServiceCreateFaqMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSKendraFrontendService.CreateFaq']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSKendraFrontendService.CreateFaq']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.CreateFaq']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.CreateFaq']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSKendraFrontendServiceCreateFaqMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSKendraFrontendService.CreateFaq'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSKendraFrontendServiceCreateFaq<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSKendraFrontendService.CreateFaq']['post']>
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
                (typeof client)['#X-Amz-Target=AWSKendraFrontendService.CreateFaq']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSKendraFrontendService.CreateFaq']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSKendraFrontendService.CreateFaq']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSKendraFrontendServiceCreateFaqMutationOptions<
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

export function getPostXAmzTargetAWSKendraFrontendServiceCreateFeaturedResultsSetMutationKey() {
  return [
    '#X-Amz-Target=AWSKendraFrontendService.CreateFeaturedResultsSet',
    '/#X-Amz-Target=AWSKendraFrontendService.CreateFeaturedResultsSet',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSKendraFrontendServiceCreateFeaturedResultsSetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.CreateFeaturedResultsSet']['post']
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
          (typeof client)['#X-Amz-Target=AWSKendraFrontendService.CreateFeaturedResultsSet']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.CreateFeaturedResultsSet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.CreateFeaturedResultsSet']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSKendraFrontendServiceCreateFeaturedResultsSetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSKendraFrontendService.CreateFeaturedResultsSet'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSKendraFrontendServiceCreateFeaturedResultsSet<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.CreateFeaturedResultsSet']['post']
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
                (typeof client)['#X-Amz-Target=AWSKendraFrontendService.CreateFeaturedResultsSet']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSKendraFrontendService.CreateFeaturedResultsSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSKendraFrontendService.CreateFeaturedResultsSet']['post']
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
      getPostXAmzTargetAWSKendraFrontendServiceCreateFeaturedResultsSetMutationOptions<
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

export function getPostXAmzTargetAWSKendraFrontendServiceCreateIndexMutationKey() {
  return [
    '#X-Amz-Target=AWSKendraFrontendService.CreateIndex',
    '/#X-Amz-Target=AWSKendraFrontendService.CreateIndex',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSKendraFrontendServiceCreateIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSKendraFrontendService.CreateIndex']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSKendraFrontendService.CreateIndex']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.CreateIndex']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.CreateIndex']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSKendraFrontendServiceCreateIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSKendraFrontendService.CreateIndex'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSKendraFrontendServiceCreateIndex<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSKendraFrontendService.CreateIndex']['post']>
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
                (typeof client)['#X-Amz-Target=AWSKendraFrontendService.CreateIndex']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSKendraFrontendService.CreateIndex']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSKendraFrontendService.CreateIndex']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSKendraFrontendServiceCreateIndexMutationOptions<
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

export function getPostXAmzTargetAWSKendraFrontendServiceCreateQuerySuggestionsBlockListMutationKey() {
  return [
    '#X-Amz-Target=AWSKendraFrontendService.CreateQuerySuggestionsBlockList',
    '/#X-Amz-Target=AWSKendraFrontendService.CreateQuerySuggestionsBlockList',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSKendraFrontendServiceCreateQuerySuggestionsBlockListMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.CreateQuerySuggestionsBlockList']['post']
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
          (typeof client)['#X-Amz-Target=AWSKendraFrontendService.CreateQuerySuggestionsBlockList']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.CreateQuerySuggestionsBlockList']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.CreateQuerySuggestionsBlockList']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSKendraFrontendServiceCreateQuerySuggestionsBlockListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSKendraFrontendService.CreateQuerySuggestionsBlockList'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSKendraFrontendServiceCreateQuerySuggestionsBlockList<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.CreateQuerySuggestionsBlockList']['post']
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
                (typeof client)['#X-Amz-Target=AWSKendraFrontendService.CreateQuerySuggestionsBlockList']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSKendraFrontendService.CreateQuerySuggestionsBlockList']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSKendraFrontendService.CreateQuerySuggestionsBlockList']['post']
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
      getPostXAmzTargetAWSKendraFrontendServiceCreateQuerySuggestionsBlockListMutationOptions<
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

export function getPostXAmzTargetAWSKendraFrontendServiceCreateThesaurusMutationKey() {
  return [
    '#X-Amz-Target=AWSKendraFrontendService.CreateThesaurus',
    '/#X-Amz-Target=AWSKendraFrontendService.CreateThesaurus',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSKendraFrontendServiceCreateThesaurusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSKendraFrontendService.CreateThesaurus']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSKendraFrontendService.CreateThesaurus']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.CreateThesaurus']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.CreateThesaurus']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSKendraFrontendServiceCreateThesaurusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSKendraFrontendService.CreateThesaurus'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSKendraFrontendServiceCreateThesaurus<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSKendraFrontendService.CreateThesaurus']['post']>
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
                (typeof client)['#X-Amz-Target=AWSKendraFrontendService.CreateThesaurus']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSKendraFrontendService.CreateThesaurus']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSKendraFrontendService.CreateThesaurus']['post']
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
      getPostXAmzTargetAWSKendraFrontendServiceCreateThesaurusMutationOptions<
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

export function getPostXAmzTargetAWSKendraFrontendServiceDeleteAccessControlConfigurationMutationKey() {
  return [
    '#X-Amz-Target=AWSKendraFrontendService.DeleteAccessControlConfiguration',
    '/#X-Amz-Target=AWSKendraFrontendService.DeleteAccessControlConfiguration',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSKendraFrontendServiceDeleteAccessControlConfigurationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DeleteAccessControlConfiguration']['post']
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
          (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DeleteAccessControlConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DeleteAccessControlConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DeleteAccessControlConfiguration']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSKendraFrontendServiceDeleteAccessControlConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSKendraFrontendService.DeleteAccessControlConfiguration'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSKendraFrontendServiceDeleteAccessControlConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DeleteAccessControlConfiguration']['post']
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
                (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DeleteAccessControlConfiguration']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DeleteAccessControlConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DeleteAccessControlConfiguration']['post']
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
      getPostXAmzTargetAWSKendraFrontendServiceDeleteAccessControlConfigurationMutationOptions<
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

export function getPostXAmzTargetAWSKendraFrontendServiceDeleteDataSourceMutationKey() {
  return [
    '#X-Amz-Target=AWSKendraFrontendService.DeleteDataSource',
    '/#X-Amz-Target=AWSKendraFrontendService.DeleteDataSource',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSKendraFrontendServiceDeleteDataSourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSKendraFrontendService.DeleteDataSource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DeleteDataSource']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DeleteDataSource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DeleteDataSource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSKendraFrontendServiceDeleteDataSourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSKendraFrontendService.DeleteDataSource'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSKendraFrontendServiceDeleteDataSource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSKendraFrontendService.DeleteDataSource']['post']>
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
                (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DeleteDataSource']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DeleteDataSource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DeleteDataSource']['post']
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
      getPostXAmzTargetAWSKendraFrontendServiceDeleteDataSourceMutationOptions<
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

export function getPostXAmzTargetAWSKendraFrontendServiceDeleteExperienceMutationKey() {
  return [
    '#X-Amz-Target=AWSKendraFrontendService.DeleteExperience',
    '/#X-Amz-Target=AWSKendraFrontendService.DeleteExperience',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSKendraFrontendServiceDeleteExperienceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSKendraFrontendService.DeleteExperience']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DeleteExperience']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DeleteExperience']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DeleteExperience']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSKendraFrontendServiceDeleteExperienceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSKendraFrontendService.DeleteExperience'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSKendraFrontendServiceDeleteExperience<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSKendraFrontendService.DeleteExperience']['post']>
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
                (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DeleteExperience']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DeleteExperience']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DeleteExperience']['post']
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
      getPostXAmzTargetAWSKendraFrontendServiceDeleteExperienceMutationOptions<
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

export function getPostXAmzTargetAWSKendraFrontendServiceDeleteFaqMutationKey() {
  return [
    '#X-Amz-Target=AWSKendraFrontendService.DeleteFaq',
    '/#X-Amz-Target=AWSKendraFrontendService.DeleteFaq',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSKendraFrontendServiceDeleteFaqMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSKendraFrontendService.DeleteFaq']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSKendraFrontendService.DeleteFaq']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DeleteFaq']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DeleteFaq']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSKendraFrontendServiceDeleteFaqMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSKendraFrontendService.DeleteFaq'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSKendraFrontendServiceDeleteFaq<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSKendraFrontendService.DeleteFaq']['post']>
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
                (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DeleteFaq']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DeleteFaq']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DeleteFaq']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSKendraFrontendServiceDeleteFaqMutationOptions<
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

export function getPostXAmzTargetAWSKendraFrontendServiceDeleteIndexMutationKey() {
  return [
    '#X-Amz-Target=AWSKendraFrontendService.DeleteIndex',
    '/#X-Amz-Target=AWSKendraFrontendService.DeleteIndex',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSKendraFrontendServiceDeleteIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSKendraFrontendService.DeleteIndex']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSKendraFrontendService.DeleteIndex']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DeleteIndex']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DeleteIndex']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSKendraFrontendServiceDeleteIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSKendraFrontendService.DeleteIndex'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSKendraFrontendServiceDeleteIndex<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSKendraFrontendService.DeleteIndex']['post']>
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
                (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DeleteIndex']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DeleteIndex']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DeleteIndex']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSKendraFrontendServiceDeleteIndexMutationOptions<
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

export function getPostXAmzTargetAWSKendraFrontendServiceDeletePrincipalMappingMutationKey() {
  return [
    '#X-Amz-Target=AWSKendraFrontendService.DeletePrincipalMapping',
    '/#X-Amz-Target=AWSKendraFrontendService.DeletePrincipalMapping',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSKendraFrontendServiceDeletePrincipalMappingMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DeletePrincipalMapping']['post']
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
          (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DeletePrincipalMapping']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DeletePrincipalMapping']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DeletePrincipalMapping']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSKendraFrontendServiceDeletePrincipalMappingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSKendraFrontendService.DeletePrincipalMapping'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSKendraFrontendServiceDeletePrincipalMapping<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DeletePrincipalMapping']['post']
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
                (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DeletePrincipalMapping']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DeletePrincipalMapping']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DeletePrincipalMapping']['post']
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
      getPostXAmzTargetAWSKendraFrontendServiceDeletePrincipalMappingMutationOptions<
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

export function getPostXAmzTargetAWSKendraFrontendServiceDeleteQuerySuggestionsBlockListMutationKey() {
  return [
    '#X-Amz-Target=AWSKendraFrontendService.DeleteQuerySuggestionsBlockList',
    '/#X-Amz-Target=AWSKendraFrontendService.DeleteQuerySuggestionsBlockList',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSKendraFrontendServiceDeleteQuerySuggestionsBlockListMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DeleteQuerySuggestionsBlockList']['post']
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
          (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DeleteQuerySuggestionsBlockList']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DeleteQuerySuggestionsBlockList']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DeleteQuerySuggestionsBlockList']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSKendraFrontendServiceDeleteQuerySuggestionsBlockListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSKendraFrontendService.DeleteQuerySuggestionsBlockList'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSKendraFrontendServiceDeleteQuerySuggestionsBlockList<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DeleteQuerySuggestionsBlockList']['post']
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
                (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DeleteQuerySuggestionsBlockList']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DeleteQuerySuggestionsBlockList']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DeleteQuerySuggestionsBlockList']['post']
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
      getPostXAmzTargetAWSKendraFrontendServiceDeleteQuerySuggestionsBlockListMutationOptions<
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

export function getPostXAmzTargetAWSKendraFrontendServiceDeleteThesaurusMutationKey() {
  return [
    '#X-Amz-Target=AWSKendraFrontendService.DeleteThesaurus',
    '/#X-Amz-Target=AWSKendraFrontendService.DeleteThesaurus',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSKendraFrontendServiceDeleteThesaurusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSKendraFrontendService.DeleteThesaurus']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DeleteThesaurus']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DeleteThesaurus']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DeleteThesaurus']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSKendraFrontendServiceDeleteThesaurusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSKendraFrontendService.DeleteThesaurus'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSKendraFrontendServiceDeleteThesaurus<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSKendraFrontendService.DeleteThesaurus']['post']>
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
                (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DeleteThesaurus']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DeleteThesaurus']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DeleteThesaurus']['post']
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
      getPostXAmzTargetAWSKendraFrontendServiceDeleteThesaurusMutationOptions<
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

export function getPostXAmzTargetAWSKendraFrontendServiceDescribeAccessControlConfigurationMutationKey() {
  return [
    '#X-Amz-Target=AWSKendraFrontendService.DescribeAccessControlConfiguration',
    '/#X-Amz-Target=AWSKendraFrontendService.DescribeAccessControlConfiguration',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSKendraFrontendServiceDescribeAccessControlConfigurationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DescribeAccessControlConfiguration']['post']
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
          (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DescribeAccessControlConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DescribeAccessControlConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DescribeAccessControlConfiguration']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSKendraFrontendServiceDescribeAccessControlConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSKendraFrontendService.DescribeAccessControlConfiguration'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSKendraFrontendServiceDescribeAccessControlConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DescribeAccessControlConfiguration']['post']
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
                (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DescribeAccessControlConfiguration']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DescribeAccessControlConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DescribeAccessControlConfiguration']['post']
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
      getPostXAmzTargetAWSKendraFrontendServiceDescribeAccessControlConfigurationMutationOptions<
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

export function getPostXAmzTargetAWSKendraFrontendServiceDescribeDataSourceMutationKey() {
  return [
    '#X-Amz-Target=AWSKendraFrontendService.DescribeDataSource',
    '/#X-Amz-Target=AWSKendraFrontendService.DescribeDataSource',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSKendraFrontendServiceDescribeDataSourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DescribeDataSource']['post']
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
          (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DescribeDataSource']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DescribeDataSource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DescribeDataSource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSKendraFrontendServiceDescribeDataSourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSKendraFrontendService.DescribeDataSource'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSKendraFrontendServiceDescribeDataSource<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DescribeDataSource']['post']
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
                (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DescribeDataSource']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DescribeDataSource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DescribeDataSource']['post']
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
      getPostXAmzTargetAWSKendraFrontendServiceDescribeDataSourceMutationOptions<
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

export function getPostXAmzTargetAWSKendraFrontendServiceDescribeExperienceMutationKey() {
  return [
    '#X-Amz-Target=AWSKendraFrontendService.DescribeExperience',
    '/#X-Amz-Target=AWSKendraFrontendService.DescribeExperience',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSKendraFrontendServiceDescribeExperienceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DescribeExperience']['post']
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
          (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DescribeExperience']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DescribeExperience']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DescribeExperience']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSKendraFrontendServiceDescribeExperienceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSKendraFrontendService.DescribeExperience'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSKendraFrontendServiceDescribeExperience<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DescribeExperience']['post']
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
                (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DescribeExperience']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DescribeExperience']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DescribeExperience']['post']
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
      getPostXAmzTargetAWSKendraFrontendServiceDescribeExperienceMutationOptions<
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

export function getPostXAmzTargetAWSKendraFrontendServiceDescribeFaqMutationKey() {
  return [
    '#X-Amz-Target=AWSKendraFrontendService.DescribeFaq',
    '/#X-Amz-Target=AWSKendraFrontendService.DescribeFaq',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSKendraFrontendServiceDescribeFaqMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSKendraFrontendService.DescribeFaq']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSKendraFrontendService.DescribeFaq']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DescribeFaq']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DescribeFaq']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSKendraFrontendServiceDescribeFaqMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSKendraFrontendService.DescribeFaq'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSKendraFrontendServiceDescribeFaq<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSKendraFrontendService.DescribeFaq']['post']>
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
                (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DescribeFaq']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DescribeFaq']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DescribeFaq']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSKendraFrontendServiceDescribeFaqMutationOptions<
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

export function getPostXAmzTargetAWSKendraFrontendServiceDescribeFeaturedResultsSetMutationKey() {
  return [
    '#X-Amz-Target=AWSKendraFrontendService.DescribeFeaturedResultsSet',
    '/#X-Amz-Target=AWSKendraFrontendService.DescribeFeaturedResultsSet',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSKendraFrontendServiceDescribeFeaturedResultsSetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DescribeFeaturedResultsSet']['post']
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
          (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DescribeFeaturedResultsSet']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DescribeFeaturedResultsSet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DescribeFeaturedResultsSet']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSKendraFrontendServiceDescribeFeaturedResultsSetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSKendraFrontendService.DescribeFeaturedResultsSet'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSKendraFrontendServiceDescribeFeaturedResultsSet<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DescribeFeaturedResultsSet']['post']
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
                (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DescribeFeaturedResultsSet']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DescribeFeaturedResultsSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DescribeFeaturedResultsSet']['post']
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
      getPostXAmzTargetAWSKendraFrontendServiceDescribeFeaturedResultsSetMutationOptions<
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

export function getPostXAmzTargetAWSKendraFrontendServiceDescribeIndexMutationKey() {
  return [
    '#X-Amz-Target=AWSKendraFrontendService.DescribeIndex',
    '/#X-Amz-Target=AWSKendraFrontendService.DescribeIndex',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSKendraFrontendServiceDescribeIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSKendraFrontendService.DescribeIndex']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSKendraFrontendService.DescribeIndex']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DescribeIndex']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DescribeIndex']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSKendraFrontendServiceDescribeIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSKendraFrontendService.DescribeIndex'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSKendraFrontendServiceDescribeIndex<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSKendraFrontendService.DescribeIndex']['post']>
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
                (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DescribeIndex']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DescribeIndex']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DescribeIndex']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSKendraFrontendServiceDescribeIndexMutationOptions<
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

export function getPostXAmzTargetAWSKendraFrontendServiceDescribePrincipalMappingMutationKey() {
  return [
    '#X-Amz-Target=AWSKendraFrontendService.DescribePrincipalMapping',
    '/#X-Amz-Target=AWSKendraFrontendService.DescribePrincipalMapping',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSKendraFrontendServiceDescribePrincipalMappingMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DescribePrincipalMapping']['post']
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
          (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DescribePrincipalMapping']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DescribePrincipalMapping']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DescribePrincipalMapping']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSKendraFrontendServiceDescribePrincipalMappingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSKendraFrontendService.DescribePrincipalMapping'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSKendraFrontendServiceDescribePrincipalMapping<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DescribePrincipalMapping']['post']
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
                (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DescribePrincipalMapping']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DescribePrincipalMapping']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DescribePrincipalMapping']['post']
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
      getPostXAmzTargetAWSKendraFrontendServiceDescribePrincipalMappingMutationOptions<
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

export function getPostXAmzTargetAWSKendraFrontendServiceDescribeQuerySuggestionsBlockListMutationKey() {
  return [
    '#X-Amz-Target=AWSKendraFrontendService.DescribeQuerySuggestionsBlockList',
    '/#X-Amz-Target=AWSKendraFrontendService.DescribeQuerySuggestionsBlockList',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSKendraFrontendServiceDescribeQuerySuggestionsBlockListMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DescribeQuerySuggestionsBlockList']['post']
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
          (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DescribeQuerySuggestionsBlockList']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DescribeQuerySuggestionsBlockList']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DescribeQuerySuggestionsBlockList']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSKendraFrontendServiceDescribeQuerySuggestionsBlockListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSKendraFrontendService.DescribeQuerySuggestionsBlockList'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSKendraFrontendServiceDescribeQuerySuggestionsBlockList<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DescribeQuerySuggestionsBlockList']['post']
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
                (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DescribeQuerySuggestionsBlockList']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DescribeQuerySuggestionsBlockList']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DescribeQuerySuggestionsBlockList']['post']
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
      getPostXAmzTargetAWSKendraFrontendServiceDescribeQuerySuggestionsBlockListMutationOptions<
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

export function getPostXAmzTargetAWSKendraFrontendServiceDescribeQuerySuggestionsConfigMutationKey() {
  return [
    '#X-Amz-Target=AWSKendraFrontendService.DescribeQuerySuggestionsConfig',
    '/#X-Amz-Target=AWSKendraFrontendService.DescribeQuerySuggestionsConfig',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSKendraFrontendServiceDescribeQuerySuggestionsConfigMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DescribeQuerySuggestionsConfig']['post']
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
          (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DescribeQuerySuggestionsConfig']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DescribeQuerySuggestionsConfig']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DescribeQuerySuggestionsConfig']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSKendraFrontendServiceDescribeQuerySuggestionsConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSKendraFrontendService.DescribeQuerySuggestionsConfig'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSKendraFrontendServiceDescribeQuerySuggestionsConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DescribeQuerySuggestionsConfig']['post']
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
                (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DescribeQuerySuggestionsConfig']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DescribeQuerySuggestionsConfig']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DescribeQuerySuggestionsConfig']['post']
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
      getPostXAmzTargetAWSKendraFrontendServiceDescribeQuerySuggestionsConfigMutationOptions<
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

export function getPostXAmzTargetAWSKendraFrontendServiceDescribeThesaurusMutationKey() {
  return [
    '#X-Amz-Target=AWSKendraFrontendService.DescribeThesaurus',
    '/#X-Amz-Target=AWSKendraFrontendService.DescribeThesaurus',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSKendraFrontendServiceDescribeThesaurusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DescribeThesaurus']['post']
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
          (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DescribeThesaurus']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DescribeThesaurus']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DescribeThesaurus']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSKendraFrontendServiceDescribeThesaurusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSKendraFrontendService.DescribeThesaurus'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSKendraFrontendServiceDescribeThesaurus<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DescribeThesaurus']['post']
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
                (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DescribeThesaurus']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DescribeThesaurus']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DescribeThesaurus']['post']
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
      getPostXAmzTargetAWSKendraFrontendServiceDescribeThesaurusMutationOptions<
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

export function getPostXAmzTargetAWSKendraFrontendServiceDisassociateEntitiesFromExperienceMutationKey() {
  return [
    '#X-Amz-Target=AWSKendraFrontendService.DisassociateEntitiesFromExperience',
    '/#X-Amz-Target=AWSKendraFrontendService.DisassociateEntitiesFromExperience',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSKendraFrontendServiceDisassociateEntitiesFromExperienceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DisassociateEntitiesFromExperience']['post']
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
          (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DisassociateEntitiesFromExperience']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DisassociateEntitiesFromExperience']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DisassociateEntitiesFromExperience']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSKendraFrontendServiceDisassociateEntitiesFromExperienceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSKendraFrontendService.DisassociateEntitiesFromExperience'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSKendraFrontendServiceDisassociateEntitiesFromExperience<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DisassociateEntitiesFromExperience']['post']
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
                (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DisassociateEntitiesFromExperience']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DisassociateEntitiesFromExperience']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DisassociateEntitiesFromExperience']['post']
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
      getPostXAmzTargetAWSKendraFrontendServiceDisassociateEntitiesFromExperienceMutationOptions<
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

export function getPostXAmzTargetAWSKendraFrontendServiceDisassociatePersonasFromEntitiesMutationKey() {
  return [
    '#X-Amz-Target=AWSKendraFrontendService.DisassociatePersonasFromEntities',
    '/#X-Amz-Target=AWSKendraFrontendService.DisassociatePersonasFromEntities',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSKendraFrontendServiceDisassociatePersonasFromEntitiesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DisassociatePersonasFromEntities']['post']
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
          (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DisassociatePersonasFromEntities']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DisassociatePersonasFromEntities']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DisassociatePersonasFromEntities']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSKendraFrontendServiceDisassociatePersonasFromEntitiesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSKendraFrontendService.DisassociatePersonasFromEntities'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSKendraFrontendServiceDisassociatePersonasFromEntities<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DisassociatePersonasFromEntities']['post']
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
                (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DisassociatePersonasFromEntities']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DisassociatePersonasFromEntities']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSKendraFrontendService.DisassociatePersonasFromEntities']['post']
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
      getPostXAmzTargetAWSKendraFrontendServiceDisassociatePersonasFromEntitiesMutationOptions<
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

export function getPostXAmzTargetAWSKendraFrontendServiceGetQuerySuggestionsMutationKey() {
  return [
    '#X-Amz-Target=AWSKendraFrontendService.GetQuerySuggestions',
    '/#X-Amz-Target=AWSKendraFrontendService.GetQuerySuggestions',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSKendraFrontendServiceGetQuerySuggestionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.GetQuerySuggestions']['post']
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
          (typeof client)['#X-Amz-Target=AWSKendraFrontendService.GetQuerySuggestions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.GetQuerySuggestions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.GetQuerySuggestions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSKendraFrontendServiceGetQuerySuggestionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSKendraFrontendService.GetQuerySuggestions'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSKendraFrontendServiceGetQuerySuggestions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.GetQuerySuggestions']['post']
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
                (typeof client)['#X-Amz-Target=AWSKendraFrontendService.GetQuerySuggestions']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSKendraFrontendService.GetQuerySuggestions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSKendraFrontendService.GetQuerySuggestions']['post']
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
      getPostXAmzTargetAWSKendraFrontendServiceGetQuerySuggestionsMutationOptions<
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

export function getPostXAmzTargetAWSKendraFrontendServiceGetSnapshotsMutationKey() {
  return [
    '#X-Amz-Target=AWSKendraFrontendService.GetSnapshots',
    '/#X-Amz-Target=AWSKendraFrontendService.GetSnapshots',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSKendraFrontendServiceGetSnapshotsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSKendraFrontendService.GetSnapshots']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSKendraFrontendService.GetSnapshots']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.GetSnapshots']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.GetSnapshots']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSKendraFrontendServiceGetSnapshotsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSKendraFrontendService.GetSnapshots'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSKendraFrontendServiceGetSnapshots<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSKendraFrontendService.GetSnapshots']['post']>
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
                (typeof client)['#X-Amz-Target=AWSKendraFrontendService.GetSnapshots']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSKendraFrontendService.GetSnapshots']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSKendraFrontendService.GetSnapshots']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSKendraFrontendServiceGetSnapshotsMutationOptions<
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

export function getPostXAmzTargetAWSKendraFrontendServiceListAccessControlConfigurationsMutationKey() {
  return [
    '#X-Amz-Target=AWSKendraFrontendService.ListAccessControlConfigurations',
    '/#X-Amz-Target=AWSKendraFrontendService.ListAccessControlConfigurations',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSKendraFrontendServiceListAccessControlConfigurationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.ListAccessControlConfigurations']['post']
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
          (typeof client)['#X-Amz-Target=AWSKendraFrontendService.ListAccessControlConfigurations']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.ListAccessControlConfigurations']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.ListAccessControlConfigurations']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSKendraFrontendServiceListAccessControlConfigurationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSKendraFrontendService.ListAccessControlConfigurations'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSKendraFrontendServiceListAccessControlConfigurations<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.ListAccessControlConfigurations']['post']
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
                (typeof client)['#X-Amz-Target=AWSKendraFrontendService.ListAccessControlConfigurations']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSKendraFrontendService.ListAccessControlConfigurations']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSKendraFrontendService.ListAccessControlConfigurations']['post']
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
      getPostXAmzTargetAWSKendraFrontendServiceListAccessControlConfigurationsMutationOptions<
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

export function getPostXAmzTargetAWSKendraFrontendServiceListDataSourceSyncJobsMutationKey() {
  return [
    '#X-Amz-Target=AWSKendraFrontendService.ListDataSourceSyncJobs',
    '/#X-Amz-Target=AWSKendraFrontendService.ListDataSourceSyncJobs',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSKendraFrontendServiceListDataSourceSyncJobsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.ListDataSourceSyncJobs']['post']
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
          (typeof client)['#X-Amz-Target=AWSKendraFrontendService.ListDataSourceSyncJobs']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.ListDataSourceSyncJobs']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.ListDataSourceSyncJobs']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSKendraFrontendServiceListDataSourceSyncJobsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSKendraFrontendService.ListDataSourceSyncJobs'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSKendraFrontendServiceListDataSourceSyncJobs<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.ListDataSourceSyncJobs']['post']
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
                (typeof client)['#X-Amz-Target=AWSKendraFrontendService.ListDataSourceSyncJobs']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSKendraFrontendService.ListDataSourceSyncJobs']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSKendraFrontendService.ListDataSourceSyncJobs']['post']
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
      getPostXAmzTargetAWSKendraFrontendServiceListDataSourceSyncJobsMutationOptions<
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

export function getPostXAmzTargetAWSKendraFrontendServiceListDataSourcesMutationKey() {
  return [
    '#X-Amz-Target=AWSKendraFrontendService.ListDataSources',
    '/#X-Amz-Target=AWSKendraFrontendService.ListDataSources',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSKendraFrontendServiceListDataSourcesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSKendraFrontendService.ListDataSources']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSKendraFrontendService.ListDataSources']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.ListDataSources']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.ListDataSources']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSKendraFrontendServiceListDataSourcesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSKendraFrontendService.ListDataSources'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSKendraFrontendServiceListDataSources<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSKendraFrontendService.ListDataSources']['post']>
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
                (typeof client)['#X-Amz-Target=AWSKendraFrontendService.ListDataSources']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSKendraFrontendService.ListDataSources']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSKendraFrontendService.ListDataSources']['post']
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
      getPostXAmzTargetAWSKendraFrontendServiceListDataSourcesMutationOptions<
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

export function getPostXAmzTargetAWSKendraFrontendServiceListEntityPersonasMutationKey() {
  return [
    '#X-Amz-Target=AWSKendraFrontendService.ListEntityPersonas',
    '/#X-Amz-Target=AWSKendraFrontendService.ListEntityPersonas',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSKendraFrontendServiceListEntityPersonasMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.ListEntityPersonas']['post']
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
          (typeof client)['#X-Amz-Target=AWSKendraFrontendService.ListEntityPersonas']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.ListEntityPersonas']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.ListEntityPersonas']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSKendraFrontendServiceListEntityPersonasMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSKendraFrontendService.ListEntityPersonas'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSKendraFrontendServiceListEntityPersonas<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.ListEntityPersonas']['post']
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
                (typeof client)['#X-Amz-Target=AWSKendraFrontendService.ListEntityPersonas']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSKendraFrontendService.ListEntityPersonas']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSKendraFrontendService.ListEntityPersonas']['post']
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
      getPostXAmzTargetAWSKendraFrontendServiceListEntityPersonasMutationOptions<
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

export function getPostXAmzTargetAWSKendraFrontendServiceListExperienceEntitiesMutationKey() {
  return [
    '#X-Amz-Target=AWSKendraFrontendService.ListExperienceEntities',
    '/#X-Amz-Target=AWSKendraFrontendService.ListExperienceEntities',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSKendraFrontendServiceListExperienceEntitiesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.ListExperienceEntities']['post']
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
          (typeof client)['#X-Amz-Target=AWSKendraFrontendService.ListExperienceEntities']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.ListExperienceEntities']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.ListExperienceEntities']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSKendraFrontendServiceListExperienceEntitiesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSKendraFrontendService.ListExperienceEntities'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSKendraFrontendServiceListExperienceEntities<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.ListExperienceEntities']['post']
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
                (typeof client)['#X-Amz-Target=AWSKendraFrontendService.ListExperienceEntities']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSKendraFrontendService.ListExperienceEntities']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSKendraFrontendService.ListExperienceEntities']['post']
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
      getPostXAmzTargetAWSKendraFrontendServiceListExperienceEntitiesMutationOptions<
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

export function getPostXAmzTargetAWSKendraFrontendServiceListExperiencesMutationKey() {
  return [
    '#X-Amz-Target=AWSKendraFrontendService.ListExperiences',
    '/#X-Amz-Target=AWSKendraFrontendService.ListExperiences',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSKendraFrontendServiceListExperiencesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSKendraFrontendService.ListExperiences']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSKendraFrontendService.ListExperiences']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.ListExperiences']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.ListExperiences']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSKendraFrontendServiceListExperiencesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSKendraFrontendService.ListExperiences'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSKendraFrontendServiceListExperiences<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSKendraFrontendService.ListExperiences']['post']>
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
                (typeof client)['#X-Amz-Target=AWSKendraFrontendService.ListExperiences']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSKendraFrontendService.ListExperiences']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSKendraFrontendService.ListExperiences']['post']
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
      getPostXAmzTargetAWSKendraFrontendServiceListExperiencesMutationOptions<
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

export function getPostXAmzTargetAWSKendraFrontendServiceListFaqsMutationKey() {
  return [
    '#X-Amz-Target=AWSKendraFrontendService.ListFaqs',
    '/#X-Amz-Target=AWSKendraFrontendService.ListFaqs',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSKendraFrontendServiceListFaqsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSKendraFrontendService.ListFaqs']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSKendraFrontendService.ListFaqs']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.ListFaqs']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.ListFaqs']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSKendraFrontendServiceListFaqsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSKendraFrontendService.ListFaqs'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSKendraFrontendServiceListFaqs<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSKendraFrontendService.ListFaqs']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSKendraFrontendService.ListFaqs']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSKendraFrontendService.ListFaqs']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSKendraFrontendService.ListFaqs']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSKendraFrontendServiceListFaqsMutationOptions<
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

export function getPostXAmzTargetAWSKendraFrontendServiceListFeaturedResultsSetsMutationKey() {
  return [
    '#X-Amz-Target=AWSKendraFrontendService.ListFeaturedResultsSets',
    '/#X-Amz-Target=AWSKendraFrontendService.ListFeaturedResultsSets',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSKendraFrontendServiceListFeaturedResultsSetsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.ListFeaturedResultsSets']['post']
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
          (typeof client)['#X-Amz-Target=AWSKendraFrontendService.ListFeaturedResultsSets']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.ListFeaturedResultsSets']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.ListFeaturedResultsSets']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSKendraFrontendServiceListFeaturedResultsSetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSKendraFrontendService.ListFeaturedResultsSets'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSKendraFrontendServiceListFeaturedResultsSets<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.ListFeaturedResultsSets']['post']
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
                (typeof client)['#X-Amz-Target=AWSKendraFrontendService.ListFeaturedResultsSets']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSKendraFrontendService.ListFeaturedResultsSets']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSKendraFrontendService.ListFeaturedResultsSets']['post']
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
      getPostXAmzTargetAWSKendraFrontendServiceListFeaturedResultsSetsMutationOptions<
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

export function getPostXAmzTargetAWSKendraFrontendServiceListGroupsOlderThanOrderingIdMutationKey() {
  return [
    '#X-Amz-Target=AWSKendraFrontendService.ListGroupsOlderThanOrderingId',
    '/#X-Amz-Target=AWSKendraFrontendService.ListGroupsOlderThanOrderingId',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSKendraFrontendServiceListGroupsOlderThanOrderingIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.ListGroupsOlderThanOrderingId']['post']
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
          (typeof client)['#X-Amz-Target=AWSKendraFrontendService.ListGroupsOlderThanOrderingId']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.ListGroupsOlderThanOrderingId']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.ListGroupsOlderThanOrderingId']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSKendraFrontendServiceListGroupsOlderThanOrderingIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSKendraFrontendService.ListGroupsOlderThanOrderingId'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSKendraFrontendServiceListGroupsOlderThanOrderingId<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.ListGroupsOlderThanOrderingId']['post']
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
                (typeof client)['#X-Amz-Target=AWSKendraFrontendService.ListGroupsOlderThanOrderingId']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSKendraFrontendService.ListGroupsOlderThanOrderingId']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSKendraFrontendService.ListGroupsOlderThanOrderingId']['post']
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
      getPostXAmzTargetAWSKendraFrontendServiceListGroupsOlderThanOrderingIdMutationOptions<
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

export function getPostXAmzTargetAWSKendraFrontendServiceListIndicesMutationKey() {
  return [
    '#X-Amz-Target=AWSKendraFrontendService.ListIndices',
    '/#X-Amz-Target=AWSKendraFrontendService.ListIndices',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSKendraFrontendServiceListIndicesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSKendraFrontendService.ListIndices']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSKendraFrontendService.ListIndices']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.ListIndices']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.ListIndices']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSKendraFrontendServiceListIndicesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSKendraFrontendService.ListIndices'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSKendraFrontendServiceListIndices<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSKendraFrontendService.ListIndices']['post']>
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
                (typeof client)['#X-Amz-Target=AWSKendraFrontendService.ListIndices']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSKendraFrontendService.ListIndices']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSKendraFrontendService.ListIndices']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSKendraFrontendServiceListIndicesMutationOptions<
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

export function getPostXAmzTargetAWSKendraFrontendServiceListQuerySuggestionsBlockListsMutationKey() {
  return [
    '#X-Amz-Target=AWSKendraFrontendService.ListQuerySuggestionsBlockLists',
    '/#X-Amz-Target=AWSKendraFrontendService.ListQuerySuggestionsBlockLists',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSKendraFrontendServiceListQuerySuggestionsBlockListsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.ListQuerySuggestionsBlockLists']['post']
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
          (typeof client)['#X-Amz-Target=AWSKendraFrontendService.ListQuerySuggestionsBlockLists']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.ListQuerySuggestionsBlockLists']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.ListQuerySuggestionsBlockLists']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSKendraFrontendServiceListQuerySuggestionsBlockListsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSKendraFrontendService.ListQuerySuggestionsBlockLists'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSKendraFrontendServiceListQuerySuggestionsBlockLists<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.ListQuerySuggestionsBlockLists']['post']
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
                (typeof client)['#X-Amz-Target=AWSKendraFrontendService.ListQuerySuggestionsBlockLists']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSKendraFrontendService.ListQuerySuggestionsBlockLists']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSKendraFrontendService.ListQuerySuggestionsBlockLists']['post']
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
      getPostXAmzTargetAWSKendraFrontendServiceListQuerySuggestionsBlockListsMutationOptions<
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

export function getPostXAmzTargetAWSKendraFrontendServiceListTagsForResourceMutationKey() {
  return [
    '#X-Amz-Target=AWSKendraFrontendService.ListTagsForResource',
    '/#X-Amz-Target=AWSKendraFrontendService.ListTagsForResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSKendraFrontendServiceListTagsForResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.ListTagsForResource']['post']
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
          (typeof client)['#X-Amz-Target=AWSKendraFrontendService.ListTagsForResource']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.ListTagsForResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.ListTagsForResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSKendraFrontendServiceListTagsForResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSKendraFrontendService.ListTagsForResource'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSKendraFrontendServiceListTagsForResource<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.ListTagsForResource']['post']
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
                (typeof client)['#X-Amz-Target=AWSKendraFrontendService.ListTagsForResource']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSKendraFrontendService.ListTagsForResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSKendraFrontendService.ListTagsForResource']['post']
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
      getPostXAmzTargetAWSKendraFrontendServiceListTagsForResourceMutationOptions<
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

export function getPostXAmzTargetAWSKendraFrontendServiceListThesauriMutationKey() {
  return [
    '#X-Amz-Target=AWSKendraFrontendService.ListThesauri',
    '/#X-Amz-Target=AWSKendraFrontendService.ListThesauri',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSKendraFrontendServiceListThesauriMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSKendraFrontendService.ListThesauri']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSKendraFrontendService.ListThesauri']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.ListThesauri']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.ListThesauri']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSKendraFrontendServiceListThesauriMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSKendraFrontendService.ListThesauri'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSKendraFrontendServiceListThesauri<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSKendraFrontendService.ListThesauri']['post']>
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
                (typeof client)['#X-Amz-Target=AWSKendraFrontendService.ListThesauri']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSKendraFrontendService.ListThesauri']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSKendraFrontendService.ListThesauri']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSKendraFrontendServiceListThesauriMutationOptions<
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

export function getPostXAmzTargetAWSKendraFrontendServicePutPrincipalMappingMutationKey() {
  return [
    '#X-Amz-Target=AWSKendraFrontendService.PutPrincipalMapping',
    '/#X-Amz-Target=AWSKendraFrontendService.PutPrincipalMapping',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSKendraFrontendServicePutPrincipalMappingMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.PutPrincipalMapping']['post']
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
          (typeof client)['#X-Amz-Target=AWSKendraFrontendService.PutPrincipalMapping']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.PutPrincipalMapping']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.PutPrincipalMapping']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSKendraFrontendServicePutPrincipalMappingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSKendraFrontendService.PutPrincipalMapping'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSKendraFrontendServicePutPrincipalMapping<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.PutPrincipalMapping']['post']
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
                (typeof client)['#X-Amz-Target=AWSKendraFrontendService.PutPrincipalMapping']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSKendraFrontendService.PutPrincipalMapping']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSKendraFrontendService.PutPrincipalMapping']['post']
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
      getPostXAmzTargetAWSKendraFrontendServicePutPrincipalMappingMutationOptions<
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

export function getPostXAmzTargetAWSKendraFrontendServiceQueryMutationKey() {
  return [
    '#X-Amz-Target=AWSKendraFrontendService.Query',
    '/#X-Amz-Target=AWSKendraFrontendService.Query',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSKendraFrontendServiceQueryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSKendraFrontendService.Query']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSKendraFrontendService.Query']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSKendraFrontendService.Query']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.Query']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSKendraFrontendServiceQueryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSKendraFrontendService.Query'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSKendraFrontendServiceQuery<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSKendraFrontendService.Query']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSKendraFrontendService.Query']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSKendraFrontendService.Query']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSKendraFrontendService.Query']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSKendraFrontendServiceQueryMutationOptions<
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

export function getPostXAmzTargetAWSKendraFrontendServiceStartDataSourceSyncJobMutationKey() {
  return [
    '#X-Amz-Target=AWSKendraFrontendService.StartDataSourceSyncJob',
    '/#X-Amz-Target=AWSKendraFrontendService.StartDataSourceSyncJob',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSKendraFrontendServiceStartDataSourceSyncJobMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.StartDataSourceSyncJob']['post']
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
          (typeof client)['#X-Amz-Target=AWSKendraFrontendService.StartDataSourceSyncJob']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.StartDataSourceSyncJob']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.StartDataSourceSyncJob']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSKendraFrontendServiceStartDataSourceSyncJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSKendraFrontendService.StartDataSourceSyncJob'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSKendraFrontendServiceStartDataSourceSyncJob<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.StartDataSourceSyncJob']['post']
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
                (typeof client)['#X-Amz-Target=AWSKendraFrontendService.StartDataSourceSyncJob']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSKendraFrontendService.StartDataSourceSyncJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSKendraFrontendService.StartDataSourceSyncJob']['post']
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
      getPostXAmzTargetAWSKendraFrontendServiceStartDataSourceSyncJobMutationOptions<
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

export function getPostXAmzTargetAWSKendraFrontendServiceStopDataSourceSyncJobMutationKey() {
  return [
    '#X-Amz-Target=AWSKendraFrontendService.StopDataSourceSyncJob',
    '/#X-Amz-Target=AWSKendraFrontendService.StopDataSourceSyncJob',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSKendraFrontendServiceStopDataSourceSyncJobMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.StopDataSourceSyncJob']['post']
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
          (typeof client)['#X-Amz-Target=AWSKendraFrontendService.StopDataSourceSyncJob']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.StopDataSourceSyncJob']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.StopDataSourceSyncJob']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSKendraFrontendServiceStopDataSourceSyncJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSKendraFrontendService.StopDataSourceSyncJob'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSKendraFrontendServiceStopDataSourceSyncJob<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.StopDataSourceSyncJob']['post']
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
                (typeof client)['#X-Amz-Target=AWSKendraFrontendService.StopDataSourceSyncJob']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSKendraFrontendService.StopDataSourceSyncJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSKendraFrontendService.StopDataSourceSyncJob']['post']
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
      getPostXAmzTargetAWSKendraFrontendServiceStopDataSourceSyncJobMutationOptions<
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

export function getPostXAmzTargetAWSKendraFrontendServiceSubmitFeedbackMutationKey() {
  return [
    '#X-Amz-Target=AWSKendraFrontendService.SubmitFeedback',
    '/#X-Amz-Target=AWSKendraFrontendService.SubmitFeedback',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSKendraFrontendServiceSubmitFeedbackMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSKendraFrontendService.SubmitFeedback']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSKendraFrontendService.SubmitFeedback']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.SubmitFeedback']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.SubmitFeedback']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSKendraFrontendServiceSubmitFeedbackMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSKendraFrontendService.SubmitFeedback'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSKendraFrontendServiceSubmitFeedback<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSKendraFrontendService.SubmitFeedback']['post']>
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
                (typeof client)['#X-Amz-Target=AWSKendraFrontendService.SubmitFeedback']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSKendraFrontendService.SubmitFeedback']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSKendraFrontendService.SubmitFeedback']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSKendraFrontendServiceSubmitFeedbackMutationOptions<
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

export function getPostXAmzTargetAWSKendraFrontendServiceTagResourceMutationKey() {
  return [
    '#X-Amz-Target=AWSKendraFrontendService.TagResource',
    '/#X-Amz-Target=AWSKendraFrontendService.TagResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSKendraFrontendServiceTagResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSKendraFrontendService.TagResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSKendraFrontendService.TagResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.TagResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.TagResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSKendraFrontendServiceTagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSKendraFrontendService.TagResource'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSKendraFrontendServiceTagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSKendraFrontendService.TagResource']['post']>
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
                (typeof client)['#X-Amz-Target=AWSKendraFrontendService.TagResource']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSKendraFrontendService.TagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSKendraFrontendService.TagResource']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSKendraFrontendServiceTagResourceMutationOptions<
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

export function getPostXAmzTargetAWSKendraFrontendServiceUntagResourceMutationKey() {
  return [
    '#X-Amz-Target=AWSKendraFrontendService.UntagResource',
    '/#X-Amz-Target=AWSKendraFrontendService.UntagResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSKendraFrontendServiceUntagResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSKendraFrontendService.UntagResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSKendraFrontendService.UntagResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.UntagResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.UntagResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSKendraFrontendServiceUntagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSKendraFrontendService.UntagResource'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSKendraFrontendServiceUntagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSKendraFrontendService.UntagResource']['post']>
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
                (typeof client)['#X-Amz-Target=AWSKendraFrontendService.UntagResource']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSKendraFrontendService.UntagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSKendraFrontendService.UntagResource']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSKendraFrontendServiceUntagResourceMutationOptions<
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

export function getPostXAmzTargetAWSKendraFrontendServiceUpdateAccessControlConfigurationMutationKey() {
  return [
    '#X-Amz-Target=AWSKendraFrontendService.UpdateAccessControlConfiguration',
    '/#X-Amz-Target=AWSKendraFrontendService.UpdateAccessControlConfiguration',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSKendraFrontendServiceUpdateAccessControlConfigurationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.UpdateAccessControlConfiguration']['post']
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
          (typeof client)['#X-Amz-Target=AWSKendraFrontendService.UpdateAccessControlConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.UpdateAccessControlConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.UpdateAccessControlConfiguration']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSKendraFrontendServiceUpdateAccessControlConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSKendraFrontendService.UpdateAccessControlConfiguration'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSKendraFrontendServiceUpdateAccessControlConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.UpdateAccessControlConfiguration']['post']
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
                (typeof client)['#X-Amz-Target=AWSKendraFrontendService.UpdateAccessControlConfiguration']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSKendraFrontendService.UpdateAccessControlConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSKendraFrontendService.UpdateAccessControlConfiguration']['post']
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
      getPostXAmzTargetAWSKendraFrontendServiceUpdateAccessControlConfigurationMutationOptions<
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

export function getPostXAmzTargetAWSKendraFrontendServiceUpdateDataSourceMutationKey() {
  return [
    '#X-Amz-Target=AWSKendraFrontendService.UpdateDataSource',
    '/#X-Amz-Target=AWSKendraFrontendService.UpdateDataSource',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSKendraFrontendServiceUpdateDataSourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSKendraFrontendService.UpdateDataSource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSKendraFrontendService.UpdateDataSource']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.UpdateDataSource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.UpdateDataSource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSKendraFrontendServiceUpdateDataSourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSKendraFrontendService.UpdateDataSource'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSKendraFrontendServiceUpdateDataSource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSKendraFrontendService.UpdateDataSource']['post']>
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
                (typeof client)['#X-Amz-Target=AWSKendraFrontendService.UpdateDataSource']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSKendraFrontendService.UpdateDataSource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSKendraFrontendService.UpdateDataSource']['post']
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
      getPostXAmzTargetAWSKendraFrontendServiceUpdateDataSourceMutationOptions<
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

export function getPostXAmzTargetAWSKendraFrontendServiceUpdateExperienceMutationKey() {
  return [
    '#X-Amz-Target=AWSKendraFrontendService.UpdateExperience',
    '/#X-Amz-Target=AWSKendraFrontendService.UpdateExperience',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSKendraFrontendServiceUpdateExperienceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSKendraFrontendService.UpdateExperience']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSKendraFrontendService.UpdateExperience']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.UpdateExperience']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.UpdateExperience']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSKendraFrontendServiceUpdateExperienceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSKendraFrontendService.UpdateExperience'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSKendraFrontendServiceUpdateExperience<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSKendraFrontendService.UpdateExperience']['post']>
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
                (typeof client)['#X-Amz-Target=AWSKendraFrontendService.UpdateExperience']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSKendraFrontendService.UpdateExperience']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSKendraFrontendService.UpdateExperience']['post']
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
      getPostXAmzTargetAWSKendraFrontendServiceUpdateExperienceMutationOptions<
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

export function getPostXAmzTargetAWSKendraFrontendServiceUpdateFeaturedResultsSetMutationKey() {
  return [
    '#X-Amz-Target=AWSKendraFrontendService.UpdateFeaturedResultsSet',
    '/#X-Amz-Target=AWSKendraFrontendService.UpdateFeaturedResultsSet',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSKendraFrontendServiceUpdateFeaturedResultsSetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.UpdateFeaturedResultsSet']['post']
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
          (typeof client)['#X-Amz-Target=AWSKendraFrontendService.UpdateFeaturedResultsSet']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.UpdateFeaturedResultsSet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.UpdateFeaturedResultsSet']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSKendraFrontendServiceUpdateFeaturedResultsSetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSKendraFrontendService.UpdateFeaturedResultsSet'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSKendraFrontendServiceUpdateFeaturedResultsSet<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.UpdateFeaturedResultsSet']['post']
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
                (typeof client)['#X-Amz-Target=AWSKendraFrontendService.UpdateFeaturedResultsSet']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSKendraFrontendService.UpdateFeaturedResultsSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSKendraFrontendService.UpdateFeaturedResultsSet']['post']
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
      getPostXAmzTargetAWSKendraFrontendServiceUpdateFeaturedResultsSetMutationOptions<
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

export function getPostXAmzTargetAWSKendraFrontendServiceUpdateIndexMutationKey() {
  return [
    '#X-Amz-Target=AWSKendraFrontendService.UpdateIndex',
    '/#X-Amz-Target=AWSKendraFrontendService.UpdateIndex',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSKendraFrontendServiceUpdateIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSKendraFrontendService.UpdateIndex']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSKendraFrontendService.UpdateIndex']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.UpdateIndex']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.UpdateIndex']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSKendraFrontendServiceUpdateIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSKendraFrontendService.UpdateIndex'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSKendraFrontendServiceUpdateIndex<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSKendraFrontendService.UpdateIndex']['post']>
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
                (typeof client)['#X-Amz-Target=AWSKendraFrontendService.UpdateIndex']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSKendraFrontendService.UpdateIndex']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSKendraFrontendService.UpdateIndex']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSKendraFrontendServiceUpdateIndexMutationOptions<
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

export function getPostXAmzTargetAWSKendraFrontendServiceUpdateQuerySuggestionsBlockListMutationKey() {
  return [
    '#X-Amz-Target=AWSKendraFrontendService.UpdateQuerySuggestionsBlockList',
    '/#X-Amz-Target=AWSKendraFrontendService.UpdateQuerySuggestionsBlockList',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSKendraFrontendServiceUpdateQuerySuggestionsBlockListMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.UpdateQuerySuggestionsBlockList']['post']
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
          (typeof client)['#X-Amz-Target=AWSKendraFrontendService.UpdateQuerySuggestionsBlockList']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.UpdateQuerySuggestionsBlockList']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.UpdateQuerySuggestionsBlockList']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSKendraFrontendServiceUpdateQuerySuggestionsBlockListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSKendraFrontendService.UpdateQuerySuggestionsBlockList'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSKendraFrontendServiceUpdateQuerySuggestionsBlockList<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.UpdateQuerySuggestionsBlockList']['post']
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
                (typeof client)['#X-Amz-Target=AWSKendraFrontendService.UpdateQuerySuggestionsBlockList']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSKendraFrontendService.UpdateQuerySuggestionsBlockList']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSKendraFrontendService.UpdateQuerySuggestionsBlockList']['post']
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
      getPostXAmzTargetAWSKendraFrontendServiceUpdateQuerySuggestionsBlockListMutationOptions<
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

export function getPostXAmzTargetAWSKendraFrontendServiceUpdateQuerySuggestionsConfigMutationKey() {
  return [
    '#X-Amz-Target=AWSKendraFrontendService.UpdateQuerySuggestionsConfig',
    '/#X-Amz-Target=AWSKendraFrontendService.UpdateQuerySuggestionsConfig',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSKendraFrontendServiceUpdateQuerySuggestionsConfigMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.UpdateQuerySuggestionsConfig']['post']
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
          (typeof client)['#X-Amz-Target=AWSKendraFrontendService.UpdateQuerySuggestionsConfig']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.UpdateQuerySuggestionsConfig']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.UpdateQuerySuggestionsConfig']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSKendraFrontendServiceUpdateQuerySuggestionsConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSKendraFrontendService.UpdateQuerySuggestionsConfig'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSKendraFrontendServiceUpdateQuerySuggestionsConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.UpdateQuerySuggestionsConfig']['post']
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
                (typeof client)['#X-Amz-Target=AWSKendraFrontendService.UpdateQuerySuggestionsConfig']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSKendraFrontendService.UpdateQuerySuggestionsConfig']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSKendraFrontendService.UpdateQuerySuggestionsConfig']['post']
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
      getPostXAmzTargetAWSKendraFrontendServiceUpdateQuerySuggestionsConfigMutationOptions<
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

export function getPostXAmzTargetAWSKendraFrontendServiceUpdateThesaurusMutationKey() {
  return [
    '#X-Amz-Target=AWSKendraFrontendService.UpdateThesaurus',
    '/#X-Amz-Target=AWSKendraFrontendService.UpdateThesaurus',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSKendraFrontendServiceUpdateThesaurusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSKendraFrontendService.UpdateThesaurus']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSKendraFrontendService.UpdateThesaurus']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.UpdateThesaurus']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSKendraFrontendService.UpdateThesaurus']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSKendraFrontendServiceUpdateThesaurusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSKendraFrontendService.UpdateThesaurus'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSKendraFrontendServiceUpdateThesaurus<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSKendraFrontendService.UpdateThesaurus']['post']>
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
                (typeof client)['#X-Amz-Target=AWSKendraFrontendService.UpdateThesaurus']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSKendraFrontendService.UpdateThesaurus']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSKendraFrontendService.UpdateThesaurus']['post']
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
      getPostXAmzTargetAWSKendraFrontendServiceUpdateThesaurusMutationOptions<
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
