import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getXAmzTargetRekognitionServiceAssociateFacesKey() {
  return ['#X-Amz-Target=RekognitionService.AssociateFaces'] as const
}

export function getXAmzTargetRekognitionServiceCompareFacesKey() {
  return ['#X-Amz-Target=RekognitionService.CompareFaces'] as const
}

export function getXAmzTargetRekognitionServiceCopyProjectVersionKey() {
  return ['#X-Amz-Target=RekognitionService.CopyProjectVersion'] as const
}

export function getXAmzTargetRekognitionServiceCreateCollectionKey() {
  return ['#X-Amz-Target=RekognitionService.CreateCollection'] as const
}

export function getXAmzTargetRekognitionServiceCreateDatasetKey() {
  return ['#X-Amz-Target=RekognitionService.CreateDataset'] as const
}

export function getXAmzTargetRekognitionServiceCreateFaceLivenessSessionKey() {
  return ['#X-Amz-Target=RekognitionService.CreateFaceLivenessSession'] as const
}

export function getXAmzTargetRekognitionServiceCreateProjectKey() {
  return ['#X-Amz-Target=RekognitionService.CreateProject'] as const
}

export function getXAmzTargetRekognitionServiceCreateProjectVersionKey() {
  return ['#X-Amz-Target=RekognitionService.CreateProjectVersion'] as const
}

export function getXAmzTargetRekognitionServiceCreateStreamProcessorKey() {
  return ['#X-Amz-Target=RekognitionService.CreateStreamProcessor'] as const
}

export function getXAmzTargetRekognitionServiceCreateUserKey() {
  return ['#X-Amz-Target=RekognitionService.CreateUser'] as const
}

export function getXAmzTargetRekognitionServiceDeleteCollectionKey() {
  return ['#X-Amz-Target=RekognitionService.DeleteCollection'] as const
}

export function getXAmzTargetRekognitionServiceDeleteDatasetKey() {
  return ['#X-Amz-Target=RekognitionService.DeleteDataset'] as const
}

export function getXAmzTargetRekognitionServiceDeleteFacesKey() {
  return ['#X-Amz-Target=RekognitionService.DeleteFaces'] as const
}

export function getXAmzTargetRekognitionServiceDeleteProjectKey() {
  return ['#X-Amz-Target=RekognitionService.DeleteProject'] as const
}

export function getXAmzTargetRekognitionServiceDeleteProjectPolicyKey() {
  return ['#X-Amz-Target=RekognitionService.DeleteProjectPolicy'] as const
}

export function getXAmzTargetRekognitionServiceDeleteProjectVersionKey() {
  return ['#X-Amz-Target=RekognitionService.DeleteProjectVersion'] as const
}

export function getXAmzTargetRekognitionServiceDeleteStreamProcessorKey() {
  return ['#X-Amz-Target=RekognitionService.DeleteStreamProcessor'] as const
}

export function getXAmzTargetRekognitionServiceDeleteUserKey() {
  return ['#X-Amz-Target=RekognitionService.DeleteUser'] as const
}

export function getXAmzTargetRekognitionServiceDescribeCollectionKey() {
  return ['#X-Amz-Target=RekognitionService.DescribeCollection'] as const
}

export function getXAmzTargetRekognitionServiceDescribeDatasetKey() {
  return ['#X-Amz-Target=RekognitionService.DescribeDataset'] as const
}

export function getXAmzTargetRekognitionServiceDescribeProjectVersionsKey() {
  return ['#X-Amz-Target=RekognitionService.DescribeProjectVersions'] as const
}

export function getXAmzTargetRekognitionServiceDescribeProjectsKey() {
  return ['#X-Amz-Target=RekognitionService.DescribeProjects'] as const
}

export function getXAmzTargetRekognitionServiceDescribeStreamProcessorKey() {
  return ['#X-Amz-Target=RekognitionService.DescribeStreamProcessor'] as const
}

export function getXAmzTargetRekognitionServiceDetectCustomLabelsKey() {
  return ['#X-Amz-Target=RekognitionService.DetectCustomLabels'] as const
}

export function getXAmzTargetRekognitionServiceDetectFacesKey() {
  return ['#X-Amz-Target=RekognitionService.DetectFaces'] as const
}

export function getXAmzTargetRekognitionServiceDetectLabelsKey() {
  return ['#X-Amz-Target=RekognitionService.DetectLabels'] as const
}

export function getXAmzTargetRekognitionServiceDetectModerationLabelsKey() {
  return ['#X-Amz-Target=RekognitionService.DetectModerationLabels'] as const
}

export function getXAmzTargetRekognitionServiceDetectProtectiveEquipmentKey() {
  return ['#X-Amz-Target=RekognitionService.DetectProtectiveEquipment'] as const
}

export function getXAmzTargetRekognitionServiceDetectTextKey() {
  return ['#X-Amz-Target=RekognitionService.DetectText'] as const
}

export function getXAmzTargetRekognitionServiceDisassociateFacesKey() {
  return ['#X-Amz-Target=RekognitionService.DisassociateFaces'] as const
}

export function getXAmzTargetRekognitionServiceDistributeDatasetEntriesKey() {
  return ['#X-Amz-Target=RekognitionService.DistributeDatasetEntries'] as const
}

export function getXAmzTargetRekognitionServiceGetCelebrityInfoKey() {
  return ['#X-Amz-Target=RekognitionService.GetCelebrityInfo'] as const
}

export function getXAmzTargetRekognitionServiceGetCelebrityRecognitionKey() {
  return ['#X-Amz-Target=RekognitionService.GetCelebrityRecognition'] as const
}

export function getXAmzTargetRekognitionServiceGetContentModerationKey() {
  return ['#X-Amz-Target=RekognitionService.GetContentModeration'] as const
}

export function getXAmzTargetRekognitionServiceGetFaceDetectionKey() {
  return ['#X-Amz-Target=RekognitionService.GetFaceDetection'] as const
}

export function getXAmzTargetRekognitionServiceGetFaceLivenessSessionResultsKey() {
  return ['#X-Amz-Target=RekognitionService.GetFaceLivenessSessionResults'] as const
}

export function getXAmzTargetRekognitionServiceGetFaceSearchKey() {
  return ['#X-Amz-Target=RekognitionService.GetFaceSearch'] as const
}

export function getXAmzTargetRekognitionServiceGetLabelDetectionKey() {
  return ['#X-Amz-Target=RekognitionService.GetLabelDetection'] as const
}

export function getXAmzTargetRekognitionServiceGetPersonTrackingKey() {
  return ['#X-Amz-Target=RekognitionService.GetPersonTracking'] as const
}

export function getXAmzTargetRekognitionServiceGetSegmentDetectionKey() {
  return ['#X-Amz-Target=RekognitionService.GetSegmentDetection'] as const
}

export function getXAmzTargetRekognitionServiceGetTextDetectionKey() {
  return ['#X-Amz-Target=RekognitionService.GetTextDetection'] as const
}

export function getXAmzTargetRekognitionServiceIndexFacesKey() {
  return ['#X-Amz-Target=RekognitionService.IndexFaces'] as const
}

export function getXAmzTargetRekognitionServiceListCollectionsKey() {
  return ['#X-Amz-Target=RekognitionService.ListCollections'] as const
}

export function getXAmzTargetRekognitionServiceListDatasetEntriesKey() {
  return ['#X-Amz-Target=RekognitionService.ListDatasetEntries'] as const
}

export function getXAmzTargetRekognitionServiceListDatasetLabelsKey() {
  return ['#X-Amz-Target=RekognitionService.ListDatasetLabels'] as const
}

export function getXAmzTargetRekognitionServiceListFacesKey() {
  return ['#X-Amz-Target=RekognitionService.ListFaces'] as const
}

export function getXAmzTargetRekognitionServiceListProjectPoliciesKey() {
  return ['#X-Amz-Target=RekognitionService.ListProjectPolicies'] as const
}

export function getXAmzTargetRekognitionServiceListStreamProcessorsKey() {
  return ['#X-Amz-Target=RekognitionService.ListStreamProcessors'] as const
}

export function getXAmzTargetRekognitionServiceListTagsForResourceKey() {
  return ['#X-Amz-Target=RekognitionService.ListTagsForResource'] as const
}

export function getXAmzTargetRekognitionServiceListUsersKey() {
  return ['#X-Amz-Target=RekognitionService.ListUsers'] as const
}

export function getXAmzTargetRekognitionServicePutProjectPolicyKey() {
  return ['#X-Amz-Target=RekognitionService.PutProjectPolicy'] as const
}

export function getXAmzTargetRekognitionServiceRecognizeCelebritiesKey() {
  return ['#X-Amz-Target=RekognitionService.RecognizeCelebrities'] as const
}

export function getXAmzTargetRekognitionServiceSearchFacesKey() {
  return ['#X-Amz-Target=RekognitionService.SearchFaces'] as const
}

export function getXAmzTargetRekognitionServiceSearchFacesByImageKey() {
  return ['#X-Amz-Target=RekognitionService.SearchFacesByImage'] as const
}

export function getXAmzTargetRekognitionServiceSearchUsersKey() {
  return ['#X-Amz-Target=RekognitionService.SearchUsers'] as const
}

export function getXAmzTargetRekognitionServiceSearchUsersByImageKey() {
  return ['#X-Amz-Target=RekognitionService.SearchUsersByImage'] as const
}

export function getXAmzTargetRekognitionServiceStartCelebrityRecognitionKey() {
  return ['#X-Amz-Target=RekognitionService.StartCelebrityRecognition'] as const
}

export function getXAmzTargetRekognitionServiceStartContentModerationKey() {
  return ['#X-Amz-Target=RekognitionService.StartContentModeration'] as const
}

export function getXAmzTargetRekognitionServiceStartFaceDetectionKey() {
  return ['#X-Amz-Target=RekognitionService.StartFaceDetection'] as const
}

export function getXAmzTargetRekognitionServiceStartFaceSearchKey() {
  return ['#X-Amz-Target=RekognitionService.StartFaceSearch'] as const
}

export function getXAmzTargetRekognitionServiceStartLabelDetectionKey() {
  return ['#X-Amz-Target=RekognitionService.StartLabelDetection'] as const
}

export function getXAmzTargetRekognitionServiceStartPersonTrackingKey() {
  return ['#X-Amz-Target=RekognitionService.StartPersonTracking'] as const
}

export function getXAmzTargetRekognitionServiceStartProjectVersionKey() {
  return ['#X-Amz-Target=RekognitionService.StartProjectVersion'] as const
}

export function getXAmzTargetRekognitionServiceStartSegmentDetectionKey() {
  return ['#X-Amz-Target=RekognitionService.StartSegmentDetection'] as const
}

export function getXAmzTargetRekognitionServiceStartStreamProcessorKey() {
  return ['#X-Amz-Target=RekognitionService.StartStreamProcessor'] as const
}

export function getXAmzTargetRekognitionServiceStartTextDetectionKey() {
  return ['#X-Amz-Target=RekognitionService.StartTextDetection'] as const
}

export function getXAmzTargetRekognitionServiceStopProjectVersionKey() {
  return ['#X-Amz-Target=RekognitionService.StopProjectVersion'] as const
}

export function getXAmzTargetRekognitionServiceStopStreamProcessorKey() {
  return ['#X-Amz-Target=RekognitionService.StopStreamProcessor'] as const
}

export function getXAmzTargetRekognitionServiceTagResourceKey() {
  return ['#X-Amz-Target=RekognitionService.TagResource'] as const
}

export function getXAmzTargetRekognitionServiceUntagResourceKey() {
  return ['#X-Amz-Target=RekognitionService.UntagResource'] as const
}

export function getXAmzTargetRekognitionServiceUpdateDatasetEntriesKey() {
  return ['#X-Amz-Target=RekognitionService.UpdateDatasetEntries'] as const
}

export function getXAmzTargetRekognitionServiceUpdateStreamProcessorKey() {
  return ['#X-Amz-Target=RekognitionService.UpdateStreamProcessor'] as const
}

export function getPostXAmzTargetRekognitionServiceAssociateFacesKey() {
  return [
    '#X-Amz-Target=RekognitionService.AssociateFaces',
    '/#X-Amz-Target=RekognitionService.AssociateFaces',
    'POST',
  ] as const
}

export function usePostXAmzTargetRekognitionServiceAssociateFaces<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.AssociateFaces']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.AssociateFaces']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.AssociateFaces']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.AssociateFaces']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRekognitionServiceAssociateFacesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.AssociateFaces']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.AssociateFaces']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.AssociateFaces']['post']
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
              (typeof client)['#X-Amz-Target=RekognitionService.AssociateFaces']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.AssociateFaces']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=RekognitionService.AssociateFaces'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRekognitionServiceCompareFacesKey() {
  return [
    '#X-Amz-Target=RekognitionService.CompareFaces',
    '/#X-Amz-Target=RekognitionService.CompareFaces',
    'POST',
  ] as const
}

export function usePostXAmzTargetRekognitionServiceCompareFaces<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.CompareFaces']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.CompareFaces']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=RekognitionService.CompareFaces']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.CompareFaces']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRekognitionServiceCompareFacesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.CompareFaces']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.CompareFaces']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.CompareFaces']['post']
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
              (typeof client)['#X-Amz-Target=RekognitionService.CompareFaces']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.CompareFaces']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=RekognitionService.CompareFaces'].post(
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

export function getPostXAmzTargetRekognitionServiceCopyProjectVersionKey() {
  return [
    '#X-Amz-Target=RekognitionService.CopyProjectVersion',
    '/#X-Amz-Target=RekognitionService.CopyProjectVersion',
    'POST',
  ] as const
}

export function usePostXAmzTargetRekognitionServiceCopyProjectVersion<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.CopyProjectVersion']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.CopyProjectVersion']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.CopyProjectVersion']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.CopyProjectVersion']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRekognitionServiceCopyProjectVersionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.CopyProjectVersion']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.CopyProjectVersion']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.CopyProjectVersion']['post']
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
              (typeof client)['#X-Amz-Target=RekognitionService.CopyProjectVersion']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.CopyProjectVersion']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=RekognitionService.CopyProjectVersion'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRekognitionServiceCreateCollectionKey() {
  return [
    '#X-Amz-Target=RekognitionService.CreateCollection',
    '/#X-Amz-Target=RekognitionService.CreateCollection',
    'POST',
  ] as const
}

export function usePostXAmzTargetRekognitionServiceCreateCollection<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.CreateCollection']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.CreateCollection']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.CreateCollection']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.CreateCollection']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRekognitionServiceCreateCollectionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.CreateCollection']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.CreateCollection']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.CreateCollection']['post']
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
              (typeof client)['#X-Amz-Target=RekognitionService.CreateCollection']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.CreateCollection']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=RekognitionService.CreateCollection'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRekognitionServiceCreateDatasetKey() {
  return [
    '#X-Amz-Target=RekognitionService.CreateDataset',
    '/#X-Amz-Target=RekognitionService.CreateDataset',
    'POST',
  ] as const
}

export function usePostXAmzTargetRekognitionServiceCreateDataset<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.CreateDataset']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.CreateDataset']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=RekognitionService.CreateDataset']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.CreateDataset']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRekognitionServiceCreateDatasetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.CreateDataset']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.CreateDataset']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.CreateDataset']['post']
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
              (typeof client)['#X-Amz-Target=RekognitionService.CreateDataset']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.CreateDataset']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=RekognitionService.CreateDataset'].post(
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

export function getPostXAmzTargetRekognitionServiceCreateFaceLivenessSessionKey() {
  return [
    '#X-Amz-Target=RekognitionService.CreateFaceLivenessSession',
    '/#X-Amz-Target=RekognitionService.CreateFaceLivenessSession',
    'POST',
  ] as const
}

export function usePostXAmzTargetRekognitionServiceCreateFaceLivenessSession<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=RekognitionService.CreateFaceLivenessSession']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=RekognitionService.CreateFaceLivenessSession']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.CreateFaceLivenessSession']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.CreateFaceLivenessSession']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRekognitionServiceCreateFaceLivenessSessionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=RekognitionService.CreateFaceLivenessSession']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.CreateFaceLivenessSession']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.CreateFaceLivenessSession']['post']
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
              (typeof client)['#X-Amz-Target=RekognitionService.CreateFaceLivenessSession']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.CreateFaceLivenessSession']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=RekognitionService.CreateFaceLivenessSession'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRekognitionServiceCreateProjectKey() {
  return [
    '#X-Amz-Target=RekognitionService.CreateProject',
    '/#X-Amz-Target=RekognitionService.CreateProject',
    'POST',
  ] as const
}

export function usePostXAmzTargetRekognitionServiceCreateProject<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.CreateProject']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.CreateProject']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=RekognitionService.CreateProject']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.CreateProject']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRekognitionServiceCreateProjectKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.CreateProject']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.CreateProject']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.CreateProject']['post']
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
              (typeof client)['#X-Amz-Target=RekognitionService.CreateProject']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.CreateProject']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=RekognitionService.CreateProject'].post(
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

export function getPostXAmzTargetRekognitionServiceCreateProjectVersionKey() {
  return [
    '#X-Amz-Target=RekognitionService.CreateProjectVersion',
    '/#X-Amz-Target=RekognitionService.CreateProjectVersion',
    'POST',
  ] as const
}

export function usePostXAmzTargetRekognitionServiceCreateProjectVersion<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.CreateProjectVersion']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.CreateProjectVersion']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.CreateProjectVersion']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.CreateProjectVersion']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRekognitionServiceCreateProjectVersionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=RekognitionService.CreateProjectVersion']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.CreateProjectVersion']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.CreateProjectVersion']['post']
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
              (typeof client)['#X-Amz-Target=RekognitionService.CreateProjectVersion']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.CreateProjectVersion']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=RekognitionService.CreateProjectVersion'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRekognitionServiceCreateStreamProcessorKey() {
  return [
    '#X-Amz-Target=RekognitionService.CreateStreamProcessor',
    '/#X-Amz-Target=RekognitionService.CreateStreamProcessor',
    'POST',
  ] as const
}

export function usePostXAmzTargetRekognitionServiceCreateStreamProcessor<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.CreateStreamProcessor']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=RekognitionService.CreateStreamProcessor']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.CreateStreamProcessor']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.CreateStreamProcessor']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRekognitionServiceCreateStreamProcessorKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=RekognitionService.CreateStreamProcessor']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.CreateStreamProcessor']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.CreateStreamProcessor']['post']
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
              (typeof client)['#X-Amz-Target=RekognitionService.CreateStreamProcessor']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.CreateStreamProcessor']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=RekognitionService.CreateStreamProcessor'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRekognitionServiceCreateUserKey() {
  return [
    '#X-Amz-Target=RekognitionService.CreateUser',
    '/#X-Amz-Target=RekognitionService.CreateUser',
    'POST',
  ] as const
}

export function usePostXAmzTargetRekognitionServiceCreateUser<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.CreateUser']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.CreateUser']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=RekognitionService.CreateUser']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=RekognitionService.CreateUser']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRekognitionServiceCreateUserKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.CreateUser']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=RekognitionService.CreateUser']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.CreateUser']['post']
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
              (typeof client)['#X-Amz-Target=RekognitionService.CreateUser']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.CreateUser']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=RekognitionService.CreateUser'].post(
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

export function getPostXAmzTargetRekognitionServiceDeleteCollectionKey() {
  return [
    '#X-Amz-Target=RekognitionService.DeleteCollection',
    '/#X-Amz-Target=RekognitionService.DeleteCollection',
    'POST',
  ] as const
}

export function usePostXAmzTargetRekognitionServiceDeleteCollection<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.DeleteCollection']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.DeleteCollection']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.DeleteCollection']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.DeleteCollection']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRekognitionServiceDeleteCollectionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.DeleteCollection']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.DeleteCollection']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.DeleteCollection']['post']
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
              (typeof client)['#X-Amz-Target=RekognitionService.DeleteCollection']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.DeleteCollection']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=RekognitionService.DeleteCollection'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRekognitionServiceDeleteDatasetKey() {
  return [
    '#X-Amz-Target=RekognitionService.DeleteDataset',
    '/#X-Amz-Target=RekognitionService.DeleteDataset',
    'POST',
  ] as const
}

export function usePostXAmzTargetRekognitionServiceDeleteDataset<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.DeleteDataset']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.DeleteDataset']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=RekognitionService.DeleteDataset']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.DeleteDataset']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRekognitionServiceDeleteDatasetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.DeleteDataset']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.DeleteDataset']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.DeleteDataset']['post']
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
              (typeof client)['#X-Amz-Target=RekognitionService.DeleteDataset']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.DeleteDataset']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=RekognitionService.DeleteDataset'].post(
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

export function getPostXAmzTargetRekognitionServiceDeleteFacesKey() {
  return [
    '#X-Amz-Target=RekognitionService.DeleteFaces',
    '/#X-Amz-Target=RekognitionService.DeleteFaces',
    'POST',
  ] as const
}

export function usePostXAmzTargetRekognitionServiceDeleteFaces<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.DeleteFaces']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.DeleteFaces']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=RekognitionService.DeleteFaces']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.DeleteFaces']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRekognitionServiceDeleteFacesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.DeleteFaces']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=RekognitionService.DeleteFaces']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.DeleteFaces']['post']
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
              (typeof client)['#X-Amz-Target=RekognitionService.DeleteFaces']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.DeleteFaces']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=RekognitionService.DeleteFaces'].post(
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

export function getPostXAmzTargetRekognitionServiceDeleteProjectKey() {
  return [
    '#X-Amz-Target=RekognitionService.DeleteProject',
    '/#X-Amz-Target=RekognitionService.DeleteProject',
    'POST',
  ] as const
}

export function usePostXAmzTargetRekognitionServiceDeleteProject<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.DeleteProject']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.DeleteProject']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=RekognitionService.DeleteProject']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.DeleteProject']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRekognitionServiceDeleteProjectKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.DeleteProject']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.DeleteProject']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.DeleteProject']['post']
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
              (typeof client)['#X-Amz-Target=RekognitionService.DeleteProject']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.DeleteProject']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=RekognitionService.DeleteProject'].post(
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

export function getPostXAmzTargetRekognitionServiceDeleteProjectPolicyKey() {
  return [
    '#X-Amz-Target=RekognitionService.DeleteProjectPolicy',
    '/#X-Amz-Target=RekognitionService.DeleteProjectPolicy',
    'POST',
  ] as const
}

export function usePostXAmzTargetRekognitionServiceDeleteProjectPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.DeleteProjectPolicy']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.DeleteProjectPolicy']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.DeleteProjectPolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.DeleteProjectPolicy']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRekognitionServiceDeleteProjectPolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=RekognitionService.DeleteProjectPolicy']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.DeleteProjectPolicy']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.DeleteProjectPolicy']['post']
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
              (typeof client)['#X-Amz-Target=RekognitionService.DeleteProjectPolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.DeleteProjectPolicy']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=RekognitionService.DeleteProjectPolicy'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRekognitionServiceDeleteProjectVersionKey() {
  return [
    '#X-Amz-Target=RekognitionService.DeleteProjectVersion',
    '/#X-Amz-Target=RekognitionService.DeleteProjectVersion',
    'POST',
  ] as const
}

export function usePostXAmzTargetRekognitionServiceDeleteProjectVersion<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.DeleteProjectVersion']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.DeleteProjectVersion']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.DeleteProjectVersion']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.DeleteProjectVersion']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRekognitionServiceDeleteProjectVersionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=RekognitionService.DeleteProjectVersion']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.DeleteProjectVersion']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.DeleteProjectVersion']['post']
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
              (typeof client)['#X-Amz-Target=RekognitionService.DeleteProjectVersion']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.DeleteProjectVersion']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=RekognitionService.DeleteProjectVersion'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRekognitionServiceDeleteStreamProcessorKey() {
  return [
    '#X-Amz-Target=RekognitionService.DeleteStreamProcessor',
    '/#X-Amz-Target=RekognitionService.DeleteStreamProcessor',
    'POST',
  ] as const
}

export function usePostXAmzTargetRekognitionServiceDeleteStreamProcessor<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.DeleteStreamProcessor']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=RekognitionService.DeleteStreamProcessor']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.DeleteStreamProcessor']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.DeleteStreamProcessor']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRekognitionServiceDeleteStreamProcessorKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=RekognitionService.DeleteStreamProcessor']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.DeleteStreamProcessor']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.DeleteStreamProcessor']['post']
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
              (typeof client)['#X-Amz-Target=RekognitionService.DeleteStreamProcessor']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.DeleteStreamProcessor']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=RekognitionService.DeleteStreamProcessor'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRekognitionServiceDeleteUserKey() {
  return [
    '#X-Amz-Target=RekognitionService.DeleteUser',
    '/#X-Amz-Target=RekognitionService.DeleteUser',
    'POST',
  ] as const
}

export function usePostXAmzTargetRekognitionServiceDeleteUser<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.DeleteUser']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.DeleteUser']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=RekognitionService.DeleteUser']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=RekognitionService.DeleteUser']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRekognitionServiceDeleteUserKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.DeleteUser']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=RekognitionService.DeleteUser']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.DeleteUser']['post']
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
              (typeof client)['#X-Amz-Target=RekognitionService.DeleteUser']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.DeleteUser']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=RekognitionService.DeleteUser'].post(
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

export function getPostXAmzTargetRekognitionServiceDescribeCollectionKey() {
  return [
    '#X-Amz-Target=RekognitionService.DescribeCollection',
    '/#X-Amz-Target=RekognitionService.DescribeCollection',
    'POST',
  ] as const
}

export function usePostXAmzTargetRekognitionServiceDescribeCollection<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.DescribeCollection']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.DescribeCollection']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.DescribeCollection']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.DescribeCollection']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRekognitionServiceDescribeCollectionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.DescribeCollection']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.DescribeCollection']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.DescribeCollection']['post']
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
              (typeof client)['#X-Amz-Target=RekognitionService.DescribeCollection']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.DescribeCollection']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=RekognitionService.DescribeCollection'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRekognitionServiceDescribeDatasetKey() {
  return [
    '#X-Amz-Target=RekognitionService.DescribeDataset',
    '/#X-Amz-Target=RekognitionService.DescribeDataset',
    'POST',
  ] as const
}

export function usePostXAmzTargetRekognitionServiceDescribeDataset<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.DescribeDataset']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.DescribeDataset']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.DescribeDataset']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.DescribeDataset']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRekognitionServiceDescribeDatasetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.DescribeDataset']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.DescribeDataset']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.DescribeDataset']['post']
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
              (typeof client)['#X-Amz-Target=RekognitionService.DescribeDataset']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.DescribeDataset']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=RekognitionService.DescribeDataset'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRekognitionServiceDescribeProjectVersionsKey() {
  return [
    '#X-Amz-Target=RekognitionService.DescribeProjectVersions',
    '/#X-Amz-Target=RekognitionService.DescribeProjectVersions',
    'POST',
  ] as const
}

export function usePostXAmzTargetRekognitionServiceDescribeProjectVersions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=RekognitionService.DescribeProjectVersions']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=RekognitionService.DescribeProjectVersions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.DescribeProjectVersions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.DescribeProjectVersions']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRekognitionServiceDescribeProjectVersionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=RekognitionService.DescribeProjectVersions']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.DescribeProjectVersions']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.DescribeProjectVersions']['post']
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
              (typeof client)['#X-Amz-Target=RekognitionService.DescribeProjectVersions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.DescribeProjectVersions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=RekognitionService.DescribeProjectVersions'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRekognitionServiceDescribeProjectsKey() {
  return [
    '#X-Amz-Target=RekognitionService.DescribeProjects',
    '/#X-Amz-Target=RekognitionService.DescribeProjects',
    'POST',
  ] as const
}

export function usePostXAmzTargetRekognitionServiceDescribeProjects<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.DescribeProjects']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.DescribeProjects']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.DescribeProjects']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.DescribeProjects']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRekognitionServiceDescribeProjectsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.DescribeProjects']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.DescribeProjects']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.DescribeProjects']['post']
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
              (typeof client)['#X-Amz-Target=RekognitionService.DescribeProjects']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.DescribeProjects']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=RekognitionService.DescribeProjects'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRekognitionServiceDescribeStreamProcessorKey() {
  return [
    '#X-Amz-Target=RekognitionService.DescribeStreamProcessor',
    '/#X-Amz-Target=RekognitionService.DescribeStreamProcessor',
    'POST',
  ] as const
}

export function usePostXAmzTargetRekognitionServiceDescribeStreamProcessor<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=RekognitionService.DescribeStreamProcessor']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=RekognitionService.DescribeStreamProcessor']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.DescribeStreamProcessor']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.DescribeStreamProcessor']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRekognitionServiceDescribeStreamProcessorKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=RekognitionService.DescribeStreamProcessor']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.DescribeStreamProcessor']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.DescribeStreamProcessor']['post']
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
              (typeof client)['#X-Amz-Target=RekognitionService.DescribeStreamProcessor']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.DescribeStreamProcessor']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=RekognitionService.DescribeStreamProcessor'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRekognitionServiceDetectCustomLabelsKey() {
  return [
    '#X-Amz-Target=RekognitionService.DetectCustomLabels',
    '/#X-Amz-Target=RekognitionService.DetectCustomLabels',
    'POST',
  ] as const
}

export function usePostXAmzTargetRekognitionServiceDetectCustomLabels<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.DetectCustomLabels']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.DetectCustomLabels']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.DetectCustomLabels']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.DetectCustomLabels']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRekognitionServiceDetectCustomLabelsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.DetectCustomLabels']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.DetectCustomLabels']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.DetectCustomLabels']['post']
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
              (typeof client)['#X-Amz-Target=RekognitionService.DetectCustomLabels']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.DetectCustomLabels']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=RekognitionService.DetectCustomLabels'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRekognitionServiceDetectFacesKey() {
  return [
    '#X-Amz-Target=RekognitionService.DetectFaces',
    '/#X-Amz-Target=RekognitionService.DetectFaces',
    'POST',
  ] as const
}

export function usePostXAmzTargetRekognitionServiceDetectFaces<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.DetectFaces']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.DetectFaces']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=RekognitionService.DetectFaces']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.DetectFaces']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRekognitionServiceDetectFacesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.DetectFaces']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=RekognitionService.DetectFaces']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.DetectFaces']['post']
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
              (typeof client)['#X-Amz-Target=RekognitionService.DetectFaces']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.DetectFaces']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=RekognitionService.DetectFaces'].post(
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

export function getPostXAmzTargetRekognitionServiceDetectLabelsKey() {
  return [
    '#X-Amz-Target=RekognitionService.DetectLabels',
    '/#X-Amz-Target=RekognitionService.DetectLabels',
    'POST',
  ] as const
}

export function usePostXAmzTargetRekognitionServiceDetectLabels<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.DetectLabels']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.DetectLabels']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=RekognitionService.DetectLabels']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.DetectLabels']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRekognitionServiceDetectLabelsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.DetectLabels']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.DetectLabels']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.DetectLabels']['post']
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
              (typeof client)['#X-Amz-Target=RekognitionService.DetectLabels']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.DetectLabels']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=RekognitionService.DetectLabels'].post(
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

export function getPostXAmzTargetRekognitionServiceDetectModerationLabelsKey() {
  return [
    '#X-Amz-Target=RekognitionService.DetectModerationLabels',
    '/#X-Amz-Target=RekognitionService.DetectModerationLabels',
    'POST',
  ] as const
}

export function usePostXAmzTargetRekognitionServiceDetectModerationLabels<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.DetectModerationLabels']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=RekognitionService.DetectModerationLabels']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.DetectModerationLabels']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.DetectModerationLabels']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRekognitionServiceDetectModerationLabelsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=RekognitionService.DetectModerationLabels']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.DetectModerationLabels']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.DetectModerationLabels']['post']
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
              (typeof client)['#X-Amz-Target=RekognitionService.DetectModerationLabels']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.DetectModerationLabels']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=RekognitionService.DetectModerationLabels'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRekognitionServiceDetectProtectiveEquipmentKey() {
  return [
    '#X-Amz-Target=RekognitionService.DetectProtectiveEquipment',
    '/#X-Amz-Target=RekognitionService.DetectProtectiveEquipment',
    'POST',
  ] as const
}

export function usePostXAmzTargetRekognitionServiceDetectProtectiveEquipment<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=RekognitionService.DetectProtectiveEquipment']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=RekognitionService.DetectProtectiveEquipment']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.DetectProtectiveEquipment']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.DetectProtectiveEquipment']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRekognitionServiceDetectProtectiveEquipmentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=RekognitionService.DetectProtectiveEquipment']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.DetectProtectiveEquipment']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.DetectProtectiveEquipment']['post']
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
              (typeof client)['#X-Amz-Target=RekognitionService.DetectProtectiveEquipment']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.DetectProtectiveEquipment']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=RekognitionService.DetectProtectiveEquipment'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRekognitionServiceDetectTextKey() {
  return [
    '#X-Amz-Target=RekognitionService.DetectText',
    '/#X-Amz-Target=RekognitionService.DetectText',
    'POST',
  ] as const
}

export function usePostXAmzTargetRekognitionServiceDetectText<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.DetectText']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.DetectText']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=RekognitionService.DetectText']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=RekognitionService.DetectText']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRekognitionServiceDetectTextKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.DetectText']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=RekognitionService.DetectText']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.DetectText']['post']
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
              (typeof client)['#X-Amz-Target=RekognitionService.DetectText']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.DetectText']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=RekognitionService.DetectText'].post(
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

export function getPostXAmzTargetRekognitionServiceDisassociateFacesKey() {
  return [
    '#X-Amz-Target=RekognitionService.DisassociateFaces',
    '/#X-Amz-Target=RekognitionService.DisassociateFaces',
    'POST',
  ] as const
}

export function usePostXAmzTargetRekognitionServiceDisassociateFaces<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.DisassociateFaces']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.DisassociateFaces']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.DisassociateFaces']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.DisassociateFaces']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRekognitionServiceDisassociateFacesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.DisassociateFaces']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.DisassociateFaces']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.DisassociateFaces']['post']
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
              (typeof client)['#X-Amz-Target=RekognitionService.DisassociateFaces']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.DisassociateFaces']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=RekognitionService.DisassociateFaces'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRekognitionServiceDistributeDatasetEntriesKey() {
  return [
    '#X-Amz-Target=RekognitionService.DistributeDatasetEntries',
    '/#X-Amz-Target=RekognitionService.DistributeDatasetEntries',
    'POST',
  ] as const
}

export function usePostXAmzTargetRekognitionServiceDistributeDatasetEntries<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=RekognitionService.DistributeDatasetEntries']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=RekognitionService.DistributeDatasetEntries']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.DistributeDatasetEntries']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.DistributeDatasetEntries']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRekognitionServiceDistributeDatasetEntriesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=RekognitionService.DistributeDatasetEntries']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.DistributeDatasetEntries']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.DistributeDatasetEntries']['post']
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
              (typeof client)['#X-Amz-Target=RekognitionService.DistributeDatasetEntries']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.DistributeDatasetEntries']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=RekognitionService.DistributeDatasetEntries'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRekognitionServiceGetCelebrityInfoKey() {
  return [
    '#X-Amz-Target=RekognitionService.GetCelebrityInfo',
    '/#X-Amz-Target=RekognitionService.GetCelebrityInfo',
    'POST',
  ] as const
}

export function usePostXAmzTargetRekognitionServiceGetCelebrityInfo<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.GetCelebrityInfo']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.GetCelebrityInfo']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.GetCelebrityInfo']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.GetCelebrityInfo']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRekognitionServiceGetCelebrityInfoKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.GetCelebrityInfo']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.GetCelebrityInfo']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.GetCelebrityInfo']['post']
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
              (typeof client)['#X-Amz-Target=RekognitionService.GetCelebrityInfo']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.GetCelebrityInfo']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=RekognitionService.GetCelebrityInfo'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRekognitionServiceGetCelebrityRecognitionKey() {
  return [
    '#X-Amz-Target=RekognitionService.GetCelebrityRecognition',
    '/#X-Amz-Target=RekognitionService.GetCelebrityRecognition',
    'POST',
  ] as const
}

export function usePostXAmzTargetRekognitionServiceGetCelebrityRecognition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=RekognitionService.GetCelebrityRecognition']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=RekognitionService.GetCelebrityRecognition']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.GetCelebrityRecognition']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.GetCelebrityRecognition']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRekognitionServiceGetCelebrityRecognitionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=RekognitionService.GetCelebrityRecognition']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.GetCelebrityRecognition']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.GetCelebrityRecognition']['post']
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
              (typeof client)['#X-Amz-Target=RekognitionService.GetCelebrityRecognition']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.GetCelebrityRecognition']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=RekognitionService.GetCelebrityRecognition'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRekognitionServiceGetContentModerationKey() {
  return [
    '#X-Amz-Target=RekognitionService.GetContentModeration',
    '/#X-Amz-Target=RekognitionService.GetContentModeration',
    'POST',
  ] as const
}

export function usePostXAmzTargetRekognitionServiceGetContentModeration<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.GetContentModeration']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.GetContentModeration']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.GetContentModeration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.GetContentModeration']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRekognitionServiceGetContentModerationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=RekognitionService.GetContentModeration']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.GetContentModeration']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.GetContentModeration']['post']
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
              (typeof client)['#X-Amz-Target=RekognitionService.GetContentModeration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.GetContentModeration']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=RekognitionService.GetContentModeration'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRekognitionServiceGetFaceDetectionKey() {
  return [
    '#X-Amz-Target=RekognitionService.GetFaceDetection',
    '/#X-Amz-Target=RekognitionService.GetFaceDetection',
    'POST',
  ] as const
}

export function usePostXAmzTargetRekognitionServiceGetFaceDetection<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.GetFaceDetection']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.GetFaceDetection']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.GetFaceDetection']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.GetFaceDetection']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRekognitionServiceGetFaceDetectionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.GetFaceDetection']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.GetFaceDetection']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.GetFaceDetection']['post']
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
              (typeof client)['#X-Amz-Target=RekognitionService.GetFaceDetection']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.GetFaceDetection']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=RekognitionService.GetFaceDetection'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRekognitionServiceGetFaceLivenessSessionResultsKey() {
  return [
    '#X-Amz-Target=RekognitionService.GetFaceLivenessSessionResults',
    '/#X-Amz-Target=RekognitionService.GetFaceLivenessSessionResults',
    'POST',
  ] as const
}

export function usePostXAmzTargetRekognitionServiceGetFaceLivenessSessionResults<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=RekognitionService.GetFaceLivenessSessionResults']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=RekognitionService.GetFaceLivenessSessionResults']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.GetFaceLivenessSessionResults']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.GetFaceLivenessSessionResults']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRekognitionServiceGetFaceLivenessSessionResultsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=RekognitionService.GetFaceLivenessSessionResults']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.GetFaceLivenessSessionResults']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.GetFaceLivenessSessionResults']['post']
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
              (typeof client)['#X-Amz-Target=RekognitionService.GetFaceLivenessSessionResults']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.GetFaceLivenessSessionResults']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=RekognitionService.GetFaceLivenessSessionResults'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRekognitionServiceGetFaceSearchKey() {
  return [
    '#X-Amz-Target=RekognitionService.GetFaceSearch',
    '/#X-Amz-Target=RekognitionService.GetFaceSearch',
    'POST',
  ] as const
}

export function usePostXAmzTargetRekognitionServiceGetFaceSearch<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.GetFaceSearch']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.GetFaceSearch']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=RekognitionService.GetFaceSearch']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.GetFaceSearch']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRekognitionServiceGetFaceSearchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.GetFaceSearch']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.GetFaceSearch']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.GetFaceSearch']['post']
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
              (typeof client)['#X-Amz-Target=RekognitionService.GetFaceSearch']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.GetFaceSearch']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=RekognitionService.GetFaceSearch'].post(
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

export function getPostXAmzTargetRekognitionServiceGetLabelDetectionKey() {
  return [
    '#X-Amz-Target=RekognitionService.GetLabelDetection',
    '/#X-Amz-Target=RekognitionService.GetLabelDetection',
    'POST',
  ] as const
}

export function usePostXAmzTargetRekognitionServiceGetLabelDetection<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.GetLabelDetection']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.GetLabelDetection']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.GetLabelDetection']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.GetLabelDetection']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRekognitionServiceGetLabelDetectionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.GetLabelDetection']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.GetLabelDetection']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.GetLabelDetection']['post']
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
              (typeof client)['#X-Amz-Target=RekognitionService.GetLabelDetection']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.GetLabelDetection']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=RekognitionService.GetLabelDetection'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRekognitionServiceGetPersonTrackingKey() {
  return [
    '#X-Amz-Target=RekognitionService.GetPersonTracking',
    '/#X-Amz-Target=RekognitionService.GetPersonTracking',
    'POST',
  ] as const
}

export function usePostXAmzTargetRekognitionServiceGetPersonTracking<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.GetPersonTracking']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.GetPersonTracking']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.GetPersonTracking']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.GetPersonTracking']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRekognitionServiceGetPersonTrackingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.GetPersonTracking']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.GetPersonTracking']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.GetPersonTracking']['post']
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
              (typeof client)['#X-Amz-Target=RekognitionService.GetPersonTracking']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.GetPersonTracking']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=RekognitionService.GetPersonTracking'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRekognitionServiceGetSegmentDetectionKey() {
  return [
    '#X-Amz-Target=RekognitionService.GetSegmentDetection',
    '/#X-Amz-Target=RekognitionService.GetSegmentDetection',
    'POST',
  ] as const
}

export function usePostXAmzTargetRekognitionServiceGetSegmentDetection<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.GetSegmentDetection']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.GetSegmentDetection']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.GetSegmentDetection']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.GetSegmentDetection']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRekognitionServiceGetSegmentDetectionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=RekognitionService.GetSegmentDetection']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.GetSegmentDetection']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.GetSegmentDetection']['post']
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
              (typeof client)['#X-Amz-Target=RekognitionService.GetSegmentDetection']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.GetSegmentDetection']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=RekognitionService.GetSegmentDetection'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRekognitionServiceGetTextDetectionKey() {
  return [
    '#X-Amz-Target=RekognitionService.GetTextDetection',
    '/#X-Amz-Target=RekognitionService.GetTextDetection',
    'POST',
  ] as const
}

export function usePostXAmzTargetRekognitionServiceGetTextDetection<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.GetTextDetection']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.GetTextDetection']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.GetTextDetection']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.GetTextDetection']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRekognitionServiceGetTextDetectionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.GetTextDetection']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.GetTextDetection']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.GetTextDetection']['post']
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
              (typeof client)['#X-Amz-Target=RekognitionService.GetTextDetection']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.GetTextDetection']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=RekognitionService.GetTextDetection'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRekognitionServiceIndexFacesKey() {
  return [
    '#X-Amz-Target=RekognitionService.IndexFaces',
    '/#X-Amz-Target=RekognitionService.IndexFaces',
    'POST',
  ] as const
}

export function usePostXAmzTargetRekognitionServiceIndexFaces<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.IndexFaces']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.IndexFaces']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=RekognitionService.IndexFaces']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=RekognitionService.IndexFaces']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRekognitionServiceIndexFacesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.IndexFaces']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=RekognitionService.IndexFaces']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.IndexFaces']['post']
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
              (typeof client)['#X-Amz-Target=RekognitionService.IndexFaces']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.IndexFaces']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=RekognitionService.IndexFaces'].post(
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

export function getPostXAmzTargetRekognitionServiceListCollectionsKey() {
  return [
    '#X-Amz-Target=RekognitionService.ListCollections',
    '/#X-Amz-Target=RekognitionService.ListCollections',
    'POST',
  ] as const
}

export function usePostXAmzTargetRekognitionServiceListCollections<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.ListCollections']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.ListCollections']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.ListCollections']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.ListCollections']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRekognitionServiceListCollectionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.ListCollections']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.ListCollections']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.ListCollections']['post']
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
              (typeof client)['#X-Amz-Target=RekognitionService.ListCollections']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.ListCollections']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=RekognitionService.ListCollections'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRekognitionServiceListDatasetEntriesKey() {
  return [
    '#X-Amz-Target=RekognitionService.ListDatasetEntries',
    '/#X-Amz-Target=RekognitionService.ListDatasetEntries',
    'POST',
  ] as const
}

export function usePostXAmzTargetRekognitionServiceListDatasetEntries<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.ListDatasetEntries']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.ListDatasetEntries']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.ListDatasetEntries']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.ListDatasetEntries']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRekognitionServiceListDatasetEntriesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.ListDatasetEntries']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.ListDatasetEntries']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.ListDatasetEntries']['post']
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
              (typeof client)['#X-Amz-Target=RekognitionService.ListDatasetEntries']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.ListDatasetEntries']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=RekognitionService.ListDatasetEntries'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRekognitionServiceListDatasetLabelsKey() {
  return [
    '#X-Amz-Target=RekognitionService.ListDatasetLabels',
    '/#X-Amz-Target=RekognitionService.ListDatasetLabels',
    'POST',
  ] as const
}

export function usePostXAmzTargetRekognitionServiceListDatasetLabels<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.ListDatasetLabels']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.ListDatasetLabels']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.ListDatasetLabels']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.ListDatasetLabels']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRekognitionServiceListDatasetLabelsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.ListDatasetLabels']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.ListDatasetLabels']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.ListDatasetLabels']['post']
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
              (typeof client)['#X-Amz-Target=RekognitionService.ListDatasetLabels']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.ListDatasetLabels']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=RekognitionService.ListDatasetLabels'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRekognitionServiceListFacesKey() {
  return [
    '#X-Amz-Target=RekognitionService.ListFaces',
    '/#X-Amz-Target=RekognitionService.ListFaces',
    'POST',
  ] as const
}

export function usePostXAmzTargetRekognitionServiceListFaces<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.ListFaces']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.ListFaces']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=RekognitionService.ListFaces']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=RekognitionService.ListFaces']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRekognitionServiceListFacesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.ListFaces']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=RekognitionService.ListFaces']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.ListFaces']['post']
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
              (typeof client)['#X-Amz-Target=RekognitionService.ListFaces']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.ListFaces']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=RekognitionService.ListFaces'].post(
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

export function getPostXAmzTargetRekognitionServiceListProjectPoliciesKey() {
  return [
    '#X-Amz-Target=RekognitionService.ListProjectPolicies',
    '/#X-Amz-Target=RekognitionService.ListProjectPolicies',
    'POST',
  ] as const
}

export function usePostXAmzTargetRekognitionServiceListProjectPolicies<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.ListProjectPolicies']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.ListProjectPolicies']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.ListProjectPolicies']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.ListProjectPolicies']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRekognitionServiceListProjectPoliciesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=RekognitionService.ListProjectPolicies']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.ListProjectPolicies']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.ListProjectPolicies']['post']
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
              (typeof client)['#X-Amz-Target=RekognitionService.ListProjectPolicies']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.ListProjectPolicies']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=RekognitionService.ListProjectPolicies'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRekognitionServiceListStreamProcessorsKey() {
  return [
    '#X-Amz-Target=RekognitionService.ListStreamProcessors',
    '/#X-Amz-Target=RekognitionService.ListStreamProcessors',
    'POST',
  ] as const
}

export function usePostXAmzTargetRekognitionServiceListStreamProcessors<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.ListStreamProcessors']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.ListStreamProcessors']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.ListStreamProcessors']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.ListStreamProcessors']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRekognitionServiceListStreamProcessorsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=RekognitionService.ListStreamProcessors']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.ListStreamProcessors']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.ListStreamProcessors']['post']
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
              (typeof client)['#X-Amz-Target=RekognitionService.ListStreamProcessors']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.ListStreamProcessors']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=RekognitionService.ListStreamProcessors'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRekognitionServiceListTagsForResourceKey() {
  return [
    '#X-Amz-Target=RekognitionService.ListTagsForResource',
    '/#X-Amz-Target=RekognitionService.ListTagsForResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetRekognitionServiceListTagsForResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.ListTagsForResource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.ListTagsForResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.ListTagsForResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.ListTagsForResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRekognitionServiceListTagsForResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=RekognitionService.ListTagsForResource']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.ListTagsForResource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.ListTagsForResource']['post']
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
              (typeof client)['#X-Amz-Target=RekognitionService.ListTagsForResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.ListTagsForResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=RekognitionService.ListTagsForResource'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRekognitionServiceListUsersKey() {
  return [
    '#X-Amz-Target=RekognitionService.ListUsers',
    '/#X-Amz-Target=RekognitionService.ListUsers',
    'POST',
  ] as const
}

export function usePostXAmzTargetRekognitionServiceListUsers<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.ListUsers']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.ListUsers']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=RekognitionService.ListUsers']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=RekognitionService.ListUsers']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRekognitionServiceListUsersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.ListUsers']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=RekognitionService.ListUsers']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.ListUsers']['post']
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
              (typeof client)['#X-Amz-Target=RekognitionService.ListUsers']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.ListUsers']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=RekognitionService.ListUsers'].post(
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

export function getPostXAmzTargetRekognitionServicePutProjectPolicyKey() {
  return [
    '#X-Amz-Target=RekognitionService.PutProjectPolicy',
    '/#X-Amz-Target=RekognitionService.PutProjectPolicy',
    'POST',
  ] as const
}

export function usePostXAmzTargetRekognitionServicePutProjectPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.PutProjectPolicy']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.PutProjectPolicy']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.PutProjectPolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.PutProjectPolicy']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRekognitionServicePutProjectPolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.PutProjectPolicy']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.PutProjectPolicy']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.PutProjectPolicy']['post']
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
              (typeof client)['#X-Amz-Target=RekognitionService.PutProjectPolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.PutProjectPolicy']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=RekognitionService.PutProjectPolicy'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRekognitionServiceRecognizeCelebritiesKey() {
  return [
    '#X-Amz-Target=RekognitionService.RecognizeCelebrities',
    '/#X-Amz-Target=RekognitionService.RecognizeCelebrities',
    'POST',
  ] as const
}

export function usePostXAmzTargetRekognitionServiceRecognizeCelebrities<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.RecognizeCelebrities']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.RecognizeCelebrities']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.RecognizeCelebrities']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.RecognizeCelebrities']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRekognitionServiceRecognizeCelebritiesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=RekognitionService.RecognizeCelebrities']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.RecognizeCelebrities']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.RecognizeCelebrities']['post']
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
              (typeof client)['#X-Amz-Target=RekognitionService.RecognizeCelebrities']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.RecognizeCelebrities']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=RekognitionService.RecognizeCelebrities'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRekognitionServiceSearchFacesKey() {
  return [
    '#X-Amz-Target=RekognitionService.SearchFaces',
    '/#X-Amz-Target=RekognitionService.SearchFaces',
    'POST',
  ] as const
}

export function usePostXAmzTargetRekognitionServiceSearchFaces<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.SearchFaces']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.SearchFaces']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=RekognitionService.SearchFaces']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.SearchFaces']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRekognitionServiceSearchFacesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.SearchFaces']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=RekognitionService.SearchFaces']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.SearchFaces']['post']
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
              (typeof client)['#X-Amz-Target=RekognitionService.SearchFaces']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.SearchFaces']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=RekognitionService.SearchFaces'].post(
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

export function getPostXAmzTargetRekognitionServiceSearchFacesByImageKey() {
  return [
    '#X-Amz-Target=RekognitionService.SearchFacesByImage',
    '/#X-Amz-Target=RekognitionService.SearchFacesByImage',
    'POST',
  ] as const
}

export function usePostXAmzTargetRekognitionServiceSearchFacesByImage<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.SearchFacesByImage']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.SearchFacesByImage']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.SearchFacesByImage']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.SearchFacesByImage']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRekognitionServiceSearchFacesByImageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.SearchFacesByImage']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.SearchFacesByImage']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.SearchFacesByImage']['post']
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
              (typeof client)['#X-Amz-Target=RekognitionService.SearchFacesByImage']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.SearchFacesByImage']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=RekognitionService.SearchFacesByImage'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRekognitionServiceSearchUsersKey() {
  return [
    '#X-Amz-Target=RekognitionService.SearchUsers',
    '/#X-Amz-Target=RekognitionService.SearchUsers',
    'POST',
  ] as const
}

export function usePostXAmzTargetRekognitionServiceSearchUsers<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.SearchUsers']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.SearchUsers']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=RekognitionService.SearchUsers']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.SearchUsers']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRekognitionServiceSearchUsersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.SearchUsers']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=RekognitionService.SearchUsers']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.SearchUsers']['post']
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
              (typeof client)['#X-Amz-Target=RekognitionService.SearchUsers']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.SearchUsers']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=RekognitionService.SearchUsers'].post(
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

export function getPostXAmzTargetRekognitionServiceSearchUsersByImageKey() {
  return [
    '#X-Amz-Target=RekognitionService.SearchUsersByImage',
    '/#X-Amz-Target=RekognitionService.SearchUsersByImage',
    'POST',
  ] as const
}

export function usePostXAmzTargetRekognitionServiceSearchUsersByImage<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.SearchUsersByImage']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.SearchUsersByImage']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.SearchUsersByImage']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.SearchUsersByImage']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRekognitionServiceSearchUsersByImageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.SearchUsersByImage']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.SearchUsersByImage']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.SearchUsersByImage']['post']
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
              (typeof client)['#X-Amz-Target=RekognitionService.SearchUsersByImage']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.SearchUsersByImage']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=RekognitionService.SearchUsersByImage'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRekognitionServiceStartCelebrityRecognitionKey() {
  return [
    '#X-Amz-Target=RekognitionService.StartCelebrityRecognition',
    '/#X-Amz-Target=RekognitionService.StartCelebrityRecognition',
    'POST',
  ] as const
}

export function usePostXAmzTargetRekognitionServiceStartCelebrityRecognition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=RekognitionService.StartCelebrityRecognition']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=RekognitionService.StartCelebrityRecognition']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.StartCelebrityRecognition']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.StartCelebrityRecognition']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRekognitionServiceStartCelebrityRecognitionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=RekognitionService.StartCelebrityRecognition']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.StartCelebrityRecognition']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.StartCelebrityRecognition']['post']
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
              (typeof client)['#X-Amz-Target=RekognitionService.StartCelebrityRecognition']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.StartCelebrityRecognition']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=RekognitionService.StartCelebrityRecognition'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRekognitionServiceStartContentModerationKey() {
  return [
    '#X-Amz-Target=RekognitionService.StartContentModeration',
    '/#X-Amz-Target=RekognitionService.StartContentModeration',
    'POST',
  ] as const
}

export function usePostXAmzTargetRekognitionServiceStartContentModeration<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.StartContentModeration']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=RekognitionService.StartContentModeration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.StartContentModeration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.StartContentModeration']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRekognitionServiceStartContentModerationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=RekognitionService.StartContentModeration']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.StartContentModeration']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.StartContentModeration']['post']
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
              (typeof client)['#X-Amz-Target=RekognitionService.StartContentModeration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.StartContentModeration']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=RekognitionService.StartContentModeration'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRekognitionServiceStartFaceDetectionKey() {
  return [
    '#X-Amz-Target=RekognitionService.StartFaceDetection',
    '/#X-Amz-Target=RekognitionService.StartFaceDetection',
    'POST',
  ] as const
}

export function usePostXAmzTargetRekognitionServiceStartFaceDetection<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.StartFaceDetection']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.StartFaceDetection']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.StartFaceDetection']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.StartFaceDetection']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRekognitionServiceStartFaceDetectionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.StartFaceDetection']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.StartFaceDetection']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.StartFaceDetection']['post']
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
              (typeof client)['#X-Amz-Target=RekognitionService.StartFaceDetection']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.StartFaceDetection']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=RekognitionService.StartFaceDetection'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRekognitionServiceStartFaceSearchKey() {
  return [
    '#X-Amz-Target=RekognitionService.StartFaceSearch',
    '/#X-Amz-Target=RekognitionService.StartFaceSearch',
    'POST',
  ] as const
}

export function usePostXAmzTargetRekognitionServiceStartFaceSearch<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.StartFaceSearch']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.StartFaceSearch']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.StartFaceSearch']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.StartFaceSearch']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRekognitionServiceStartFaceSearchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.StartFaceSearch']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.StartFaceSearch']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.StartFaceSearch']['post']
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
              (typeof client)['#X-Amz-Target=RekognitionService.StartFaceSearch']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.StartFaceSearch']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=RekognitionService.StartFaceSearch'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRekognitionServiceStartLabelDetectionKey() {
  return [
    '#X-Amz-Target=RekognitionService.StartLabelDetection',
    '/#X-Amz-Target=RekognitionService.StartLabelDetection',
    'POST',
  ] as const
}

export function usePostXAmzTargetRekognitionServiceStartLabelDetection<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.StartLabelDetection']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.StartLabelDetection']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.StartLabelDetection']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.StartLabelDetection']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRekognitionServiceStartLabelDetectionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=RekognitionService.StartLabelDetection']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.StartLabelDetection']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.StartLabelDetection']['post']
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
              (typeof client)['#X-Amz-Target=RekognitionService.StartLabelDetection']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.StartLabelDetection']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=RekognitionService.StartLabelDetection'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRekognitionServiceStartPersonTrackingKey() {
  return [
    '#X-Amz-Target=RekognitionService.StartPersonTracking',
    '/#X-Amz-Target=RekognitionService.StartPersonTracking',
    'POST',
  ] as const
}

export function usePostXAmzTargetRekognitionServiceStartPersonTracking<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.StartPersonTracking']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.StartPersonTracking']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.StartPersonTracking']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.StartPersonTracking']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRekognitionServiceStartPersonTrackingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=RekognitionService.StartPersonTracking']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.StartPersonTracking']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.StartPersonTracking']['post']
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
              (typeof client)['#X-Amz-Target=RekognitionService.StartPersonTracking']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.StartPersonTracking']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=RekognitionService.StartPersonTracking'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRekognitionServiceStartProjectVersionKey() {
  return [
    '#X-Amz-Target=RekognitionService.StartProjectVersion',
    '/#X-Amz-Target=RekognitionService.StartProjectVersion',
    'POST',
  ] as const
}

export function usePostXAmzTargetRekognitionServiceStartProjectVersion<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.StartProjectVersion']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.StartProjectVersion']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.StartProjectVersion']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.StartProjectVersion']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRekognitionServiceStartProjectVersionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=RekognitionService.StartProjectVersion']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.StartProjectVersion']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.StartProjectVersion']['post']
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
              (typeof client)['#X-Amz-Target=RekognitionService.StartProjectVersion']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.StartProjectVersion']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=RekognitionService.StartProjectVersion'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRekognitionServiceStartSegmentDetectionKey() {
  return [
    '#X-Amz-Target=RekognitionService.StartSegmentDetection',
    '/#X-Amz-Target=RekognitionService.StartSegmentDetection',
    'POST',
  ] as const
}

export function usePostXAmzTargetRekognitionServiceStartSegmentDetection<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.StartSegmentDetection']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=RekognitionService.StartSegmentDetection']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.StartSegmentDetection']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.StartSegmentDetection']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRekognitionServiceStartSegmentDetectionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=RekognitionService.StartSegmentDetection']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.StartSegmentDetection']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.StartSegmentDetection']['post']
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
              (typeof client)['#X-Amz-Target=RekognitionService.StartSegmentDetection']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.StartSegmentDetection']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=RekognitionService.StartSegmentDetection'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRekognitionServiceStartStreamProcessorKey() {
  return [
    '#X-Amz-Target=RekognitionService.StartStreamProcessor',
    '/#X-Amz-Target=RekognitionService.StartStreamProcessor',
    'POST',
  ] as const
}

export function usePostXAmzTargetRekognitionServiceStartStreamProcessor<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.StartStreamProcessor']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.StartStreamProcessor']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.StartStreamProcessor']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.StartStreamProcessor']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRekognitionServiceStartStreamProcessorKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=RekognitionService.StartStreamProcessor']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.StartStreamProcessor']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.StartStreamProcessor']['post']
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
              (typeof client)['#X-Amz-Target=RekognitionService.StartStreamProcessor']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.StartStreamProcessor']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=RekognitionService.StartStreamProcessor'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRekognitionServiceStartTextDetectionKey() {
  return [
    '#X-Amz-Target=RekognitionService.StartTextDetection',
    '/#X-Amz-Target=RekognitionService.StartTextDetection',
    'POST',
  ] as const
}

export function usePostXAmzTargetRekognitionServiceStartTextDetection<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.StartTextDetection']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.StartTextDetection']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.StartTextDetection']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.StartTextDetection']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRekognitionServiceStartTextDetectionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.StartTextDetection']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.StartTextDetection']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.StartTextDetection']['post']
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
              (typeof client)['#X-Amz-Target=RekognitionService.StartTextDetection']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.StartTextDetection']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=RekognitionService.StartTextDetection'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRekognitionServiceStopProjectVersionKey() {
  return [
    '#X-Amz-Target=RekognitionService.StopProjectVersion',
    '/#X-Amz-Target=RekognitionService.StopProjectVersion',
    'POST',
  ] as const
}

export function usePostXAmzTargetRekognitionServiceStopProjectVersion<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.StopProjectVersion']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.StopProjectVersion']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.StopProjectVersion']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.StopProjectVersion']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRekognitionServiceStopProjectVersionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.StopProjectVersion']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.StopProjectVersion']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.StopProjectVersion']['post']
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
              (typeof client)['#X-Amz-Target=RekognitionService.StopProjectVersion']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.StopProjectVersion']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=RekognitionService.StopProjectVersion'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRekognitionServiceStopStreamProcessorKey() {
  return [
    '#X-Amz-Target=RekognitionService.StopStreamProcessor',
    '/#X-Amz-Target=RekognitionService.StopStreamProcessor',
    'POST',
  ] as const
}

export function usePostXAmzTargetRekognitionServiceStopStreamProcessor<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.StopStreamProcessor']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.StopStreamProcessor']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.StopStreamProcessor']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.StopStreamProcessor']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRekognitionServiceStopStreamProcessorKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=RekognitionService.StopStreamProcessor']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.StopStreamProcessor']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.StopStreamProcessor']['post']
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
              (typeof client)['#X-Amz-Target=RekognitionService.StopStreamProcessor']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.StopStreamProcessor']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=RekognitionService.StopStreamProcessor'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRekognitionServiceTagResourceKey() {
  return [
    '#X-Amz-Target=RekognitionService.TagResource',
    '/#X-Amz-Target=RekognitionService.TagResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetRekognitionServiceTagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.TagResource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.TagResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=RekognitionService.TagResource']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.TagResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRekognitionServiceTagResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.TagResource']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=RekognitionService.TagResource']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.TagResource']['post']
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
              (typeof client)['#X-Amz-Target=RekognitionService.TagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.TagResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=RekognitionService.TagResource'].post(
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

export function getPostXAmzTargetRekognitionServiceUntagResourceKey() {
  return [
    '#X-Amz-Target=RekognitionService.UntagResource',
    '/#X-Amz-Target=RekognitionService.UntagResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetRekognitionServiceUntagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.UntagResource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.UntagResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=RekognitionService.UntagResource']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.UntagResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRekognitionServiceUntagResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.UntagResource']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.UntagResource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.UntagResource']['post']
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
              (typeof client)['#X-Amz-Target=RekognitionService.UntagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.UntagResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=RekognitionService.UntagResource'].post(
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

export function getPostXAmzTargetRekognitionServiceUpdateDatasetEntriesKey() {
  return [
    '#X-Amz-Target=RekognitionService.UpdateDatasetEntries',
    '/#X-Amz-Target=RekognitionService.UpdateDatasetEntries',
    'POST',
  ] as const
}

export function usePostXAmzTargetRekognitionServiceUpdateDatasetEntries<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.UpdateDatasetEntries']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.UpdateDatasetEntries']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.UpdateDatasetEntries']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.UpdateDatasetEntries']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRekognitionServiceUpdateDatasetEntriesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=RekognitionService.UpdateDatasetEntries']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.UpdateDatasetEntries']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.UpdateDatasetEntries']['post']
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
              (typeof client)['#X-Amz-Target=RekognitionService.UpdateDatasetEntries']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.UpdateDatasetEntries']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=RekognitionService.UpdateDatasetEntries'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRekognitionServiceUpdateStreamProcessorKey() {
  return [
    '#X-Amz-Target=RekognitionService.UpdateStreamProcessor',
    '/#X-Amz-Target=RekognitionService.UpdateStreamProcessor',
    'POST',
  ] as const
}

export function usePostXAmzTargetRekognitionServiceUpdateStreamProcessor<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=RekognitionService.UpdateStreamProcessor']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=RekognitionService.UpdateStreamProcessor']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.UpdateStreamProcessor']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=RekognitionService.UpdateStreamProcessor']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRekognitionServiceUpdateStreamProcessorKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=RekognitionService.UpdateStreamProcessor']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.UpdateStreamProcessor']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=RekognitionService.UpdateStreamProcessor']['post']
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
              (typeof client)['#X-Amz-Target=RekognitionService.UpdateStreamProcessor']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=RekognitionService.UpdateStreamProcessor']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=RekognitionService.UpdateStreamProcessor'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
