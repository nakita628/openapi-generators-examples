import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getXAmzTargetAWSIESnowballJobManagementServiceCancelClusterKey() {
  return ['#X-Amz-Target=AWSIESnowballJobManagementService.CancelCluster'] as const
}

export function getXAmzTargetAWSIESnowballJobManagementServiceCancelJobKey() {
  return ['#X-Amz-Target=AWSIESnowballJobManagementService.CancelJob'] as const
}

export function getXAmzTargetAWSIESnowballJobManagementServiceCreateAddressKey() {
  return ['#X-Amz-Target=AWSIESnowballJobManagementService.CreateAddress'] as const
}

export function getXAmzTargetAWSIESnowballJobManagementServiceCreateClusterKey() {
  return ['#X-Amz-Target=AWSIESnowballJobManagementService.CreateCluster'] as const
}

export function getXAmzTargetAWSIESnowballJobManagementServiceCreateJobKey() {
  return ['#X-Amz-Target=AWSIESnowballJobManagementService.CreateJob'] as const
}

export function getXAmzTargetAWSIESnowballJobManagementServiceCreateLongTermPricingKey() {
  return ['#X-Amz-Target=AWSIESnowballJobManagementService.CreateLongTermPricing'] as const
}

export function getXAmzTargetAWSIESnowballJobManagementServiceCreateReturnShippingLabelKey() {
  return ['#X-Amz-Target=AWSIESnowballJobManagementService.CreateReturnShippingLabel'] as const
}

export function getXAmzTargetAWSIESnowballJobManagementServiceDescribeAddressKey() {
  return ['#X-Amz-Target=AWSIESnowballJobManagementService.DescribeAddress'] as const
}

export function getXAmzTargetAWSIESnowballJobManagementServiceDescribeAddressesKey() {
  return ['#X-Amz-Target=AWSIESnowballJobManagementService.DescribeAddresses'] as const
}

export function getXAmzTargetAWSIESnowballJobManagementServiceDescribeClusterKey() {
  return ['#X-Amz-Target=AWSIESnowballJobManagementService.DescribeCluster'] as const
}

export function getXAmzTargetAWSIESnowballJobManagementServiceDescribeJobKey() {
  return ['#X-Amz-Target=AWSIESnowballJobManagementService.DescribeJob'] as const
}

export function getXAmzTargetAWSIESnowballJobManagementServiceDescribeReturnShippingLabelKey() {
  return ['#X-Amz-Target=AWSIESnowballJobManagementService.DescribeReturnShippingLabel'] as const
}

export function getXAmzTargetAWSIESnowballJobManagementServiceGetJobManifestKey() {
  return ['#X-Amz-Target=AWSIESnowballJobManagementService.GetJobManifest'] as const
}

export function getXAmzTargetAWSIESnowballJobManagementServiceGetJobUnlockCodeKey() {
  return ['#X-Amz-Target=AWSIESnowballJobManagementService.GetJobUnlockCode'] as const
}

export function getXAmzTargetAWSIESnowballJobManagementServiceGetSnowballUsageKey() {
  return ['#X-Amz-Target=AWSIESnowballJobManagementService.GetSnowballUsage'] as const
}

export function getXAmzTargetAWSIESnowballJobManagementServiceGetSoftwareUpdatesKey() {
  return ['#X-Amz-Target=AWSIESnowballJobManagementService.GetSoftwareUpdates'] as const
}

export function getXAmzTargetAWSIESnowballJobManagementServiceListClusterJobsKey() {
  return ['#X-Amz-Target=AWSIESnowballJobManagementService.ListClusterJobs'] as const
}

export function getXAmzTargetAWSIESnowballJobManagementServiceListClustersKey() {
  return ['#X-Amz-Target=AWSIESnowballJobManagementService.ListClusters'] as const
}

export function getXAmzTargetAWSIESnowballJobManagementServiceListCompatibleImagesKey() {
  return ['#X-Amz-Target=AWSIESnowballJobManagementService.ListCompatibleImages'] as const
}

export function getXAmzTargetAWSIESnowballJobManagementServiceListJobsKey() {
  return ['#X-Amz-Target=AWSIESnowballJobManagementService.ListJobs'] as const
}

export function getXAmzTargetAWSIESnowballJobManagementServiceListLongTermPricingKey() {
  return ['#X-Amz-Target=AWSIESnowballJobManagementService.ListLongTermPricing'] as const
}

export function getXAmzTargetAWSIESnowballJobManagementServiceListServiceVersionsKey() {
  return ['#X-Amz-Target=AWSIESnowballJobManagementService.ListServiceVersions'] as const
}

export function getXAmzTargetAWSIESnowballJobManagementServiceUpdateClusterKey() {
  return ['#X-Amz-Target=AWSIESnowballJobManagementService.UpdateCluster'] as const
}

export function getXAmzTargetAWSIESnowballJobManagementServiceUpdateJobKey() {
  return ['#X-Amz-Target=AWSIESnowballJobManagementService.UpdateJob'] as const
}

export function getXAmzTargetAWSIESnowballJobManagementServiceUpdateJobShipmentStateKey() {
  return ['#X-Amz-Target=AWSIESnowballJobManagementService.UpdateJobShipmentState'] as const
}

export function getXAmzTargetAWSIESnowballJobManagementServiceUpdateLongTermPricingKey() {
  return ['#X-Amz-Target=AWSIESnowballJobManagementService.UpdateLongTermPricing'] as const
}

export function getPostXAmzTargetAWSIESnowballJobManagementServiceCancelClusterMutationKey() {
  return [
    '#X-Amz-Target=AWSIESnowballJobManagementService.CancelCluster',
    '/#X-Amz-Target=AWSIESnowballJobManagementService.CancelCluster',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSIESnowballJobManagementServiceCancelClusterMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.CancelCluster']['post']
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
          (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.CancelCluster']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.CancelCluster']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.CancelCluster']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSIESnowballJobManagementServiceCancelClusterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSIESnowballJobManagementService.CancelCluster'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSIESnowballJobManagementServiceCancelCluster<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.CancelCluster']['post']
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
                (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.CancelCluster']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.CancelCluster']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.CancelCluster']['post']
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
      getPostXAmzTargetAWSIESnowballJobManagementServiceCancelClusterMutationOptions<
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

export function getPostXAmzTargetAWSIESnowballJobManagementServiceCancelJobMutationKey() {
  return [
    '#X-Amz-Target=AWSIESnowballJobManagementService.CancelJob',
    '/#X-Amz-Target=AWSIESnowballJobManagementService.CancelJob',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSIESnowballJobManagementServiceCancelJobMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.CancelJob']['post']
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
          (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.CancelJob']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.CancelJob']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.CancelJob']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSIESnowballJobManagementServiceCancelJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSIESnowballJobManagementService.CancelJob'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSIESnowballJobManagementServiceCancelJob<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.CancelJob']['post']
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
                (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.CancelJob']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.CancelJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.CancelJob']['post']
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
      getPostXAmzTargetAWSIESnowballJobManagementServiceCancelJobMutationOptions<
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

export function getPostXAmzTargetAWSIESnowballJobManagementServiceCreateAddressMutationKey() {
  return [
    '#X-Amz-Target=AWSIESnowballJobManagementService.CreateAddress',
    '/#X-Amz-Target=AWSIESnowballJobManagementService.CreateAddress',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSIESnowballJobManagementServiceCreateAddressMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.CreateAddress']['post']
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
          (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.CreateAddress']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.CreateAddress']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.CreateAddress']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSIESnowballJobManagementServiceCreateAddressMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSIESnowballJobManagementService.CreateAddress'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSIESnowballJobManagementServiceCreateAddress<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.CreateAddress']['post']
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
                (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.CreateAddress']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.CreateAddress']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.CreateAddress']['post']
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
      getPostXAmzTargetAWSIESnowballJobManagementServiceCreateAddressMutationOptions<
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

export function getPostXAmzTargetAWSIESnowballJobManagementServiceCreateClusterMutationKey() {
  return [
    '#X-Amz-Target=AWSIESnowballJobManagementService.CreateCluster',
    '/#X-Amz-Target=AWSIESnowballJobManagementService.CreateCluster',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSIESnowballJobManagementServiceCreateClusterMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.CreateCluster']['post']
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
          (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.CreateCluster']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.CreateCluster']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.CreateCluster']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSIESnowballJobManagementServiceCreateClusterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSIESnowballJobManagementService.CreateCluster'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSIESnowballJobManagementServiceCreateCluster<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.CreateCluster']['post']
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
                (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.CreateCluster']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.CreateCluster']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.CreateCluster']['post']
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
      getPostXAmzTargetAWSIESnowballJobManagementServiceCreateClusterMutationOptions<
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

export function getPostXAmzTargetAWSIESnowballJobManagementServiceCreateJobMutationKey() {
  return [
    '#X-Amz-Target=AWSIESnowballJobManagementService.CreateJob',
    '/#X-Amz-Target=AWSIESnowballJobManagementService.CreateJob',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSIESnowballJobManagementServiceCreateJobMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.CreateJob']['post']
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
          (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.CreateJob']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.CreateJob']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.CreateJob']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSIESnowballJobManagementServiceCreateJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSIESnowballJobManagementService.CreateJob'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSIESnowballJobManagementServiceCreateJob<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.CreateJob']['post']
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
                (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.CreateJob']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.CreateJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.CreateJob']['post']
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
      getPostXAmzTargetAWSIESnowballJobManagementServiceCreateJobMutationOptions<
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

export function getPostXAmzTargetAWSIESnowballJobManagementServiceCreateLongTermPricingMutationKey() {
  return [
    '#X-Amz-Target=AWSIESnowballJobManagementService.CreateLongTermPricing',
    '/#X-Amz-Target=AWSIESnowballJobManagementService.CreateLongTermPricing',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSIESnowballJobManagementServiceCreateLongTermPricingMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.CreateLongTermPricing']['post']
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
          (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.CreateLongTermPricing']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.CreateLongTermPricing']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.CreateLongTermPricing']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSIESnowballJobManagementServiceCreateLongTermPricingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSIESnowballJobManagementService.CreateLongTermPricing'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSIESnowballJobManagementServiceCreateLongTermPricing<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.CreateLongTermPricing']['post']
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
                (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.CreateLongTermPricing']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.CreateLongTermPricing']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.CreateLongTermPricing']['post']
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
      getPostXAmzTargetAWSIESnowballJobManagementServiceCreateLongTermPricingMutationOptions<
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

export function getPostXAmzTargetAWSIESnowballJobManagementServiceCreateReturnShippingLabelMutationKey() {
  return [
    '#X-Amz-Target=AWSIESnowballJobManagementService.CreateReturnShippingLabel',
    '/#X-Amz-Target=AWSIESnowballJobManagementService.CreateReturnShippingLabel',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSIESnowballJobManagementServiceCreateReturnShippingLabelMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.CreateReturnShippingLabel']['post']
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
          (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.CreateReturnShippingLabel']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.CreateReturnShippingLabel']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.CreateReturnShippingLabel']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSIESnowballJobManagementServiceCreateReturnShippingLabelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSIESnowballJobManagementService.CreateReturnShippingLabel'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSIESnowballJobManagementServiceCreateReturnShippingLabel<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.CreateReturnShippingLabel']['post']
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
                (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.CreateReturnShippingLabel']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.CreateReturnShippingLabel']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.CreateReturnShippingLabel']['post']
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
      getPostXAmzTargetAWSIESnowballJobManagementServiceCreateReturnShippingLabelMutationOptions<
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

export function getPostXAmzTargetAWSIESnowballJobManagementServiceDescribeAddressMutationKey() {
  return [
    '#X-Amz-Target=AWSIESnowballJobManagementService.DescribeAddress',
    '/#X-Amz-Target=AWSIESnowballJobManagementService.DescribeAddress',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSIESnowballJobManagementServiceDescribeAddressMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.DescribeAddress']['post']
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
          (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.DescribeAddress']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.DescribeAddress']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.DescribeAddress']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSIESnowballJobManagementServiceDescribeAddressMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSIESnowballJobManagementService.DescribeAddress'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSIESnowballJobManagementServiceDescribeAddress<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.DescribeAddress']['post']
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
                (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.DescribeAddress']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.DescribeAddress']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.DescribeAddress']['post']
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
      getPostXAmzTargetAWSIESnowballJobManagementServiceDescribeAddressMutationOptions<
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

export function getPostXAmzTargetAWSIESnowballJobManagementServiceDescribeAddressesMutationKey() {
  return [
    '#X-Amz-Target=AWSIESnowballJobManagementService.DescribeAddresses',
    '/#X-Amz-Target=AWSIESnowballJobManagementService.DescribeAddresses',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSIESnowballJobManagementServiceDescribeAddressesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.DescribeAddresses']['post']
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
          (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.DescribeAddresses']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.DescribeAddresses']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.DescribeAddresses']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSIESnowballJobManagementServiceDescribeAddressesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSIESnowballJobManagementService.DescribeAddresses'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSIESnowballJobManagementServiceDescribeAddresses<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.DescribeAddresses']['post']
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
                (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.DescribeAddresses']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.DescribeAddresses']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.DescribeAddresses']['post']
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
      getPostXAmzTargetAWSIESnowballJobManagementServiceDescribeAddressesMutationOptions<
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

export function getPostXAmzTargetAWSIESnowballJobManagementServiceDescribeClusterMutationKey() {
  return [
    '#X-Amz-Target=AWSIESnowballJobManagementService.DescribeCluster',
    '/#X-Amz-Target=AWSIESnowballJobManagementService.DescribeCluster',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSIESnowballJobManagementServiceDescribeClusterMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.DescribeCluster']['post']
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
          (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.DescribeCluster']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.DescribeCluster']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.DescribeCluster']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSIESnowballJobManagementServiceDescribeClusterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSIESnowballJobManagementService.DescribeCluster'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSIESnowballJobManagementServiceDescribeCluster<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.DescribeCluster']['post']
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
                (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.DescribeCluster']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.DescribeCluster']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.DescribeCluster']['post']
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
      getPostXAmzTargetAWSIESnowballJobManagementServiceDescribeClusterMutationOptions<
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

export function getPostXAmzTargetAWSIESnowballJobManagementServiceDescribeJobMutationKey() {
  return [
    '#X-Amz-Target=AWSIESnowballJobManagementService.DescribeJob',
    '/#X-Amz-Target=AWSIESnowballJobManagementService.DescribeJob',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSIESnowballJobManagementServiceDescribeJobMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.DescribeJob']['post']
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
          (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.DescribeJob']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.DescribeJob']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.DescribeJob']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSIESnowballJobManagementServiceDescribeJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSIESnowballJobManagementService.DescribeJob'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSIESnowballJobManagementServiceDescribeJob<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.DescribeJob']['post']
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
                (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.DescribeJob']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.DescribeJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.DescribeJob']['post']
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
      getPostXAmzTargetAWSIESnowballJobManagementServiceDescribeJobMutationOptions<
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

export function getPostXAmzTargetAWSIESnowballJobManagementServiceDescribeReturnShippingLabelMutationKey() {
  return [
    '#X-Amz-Target=AWSIESnowballJobManagementService.DescribeReturnShippingLabel',
    '/#X-Amz-Target=AWSIESnowballJobManagementService.DescribeReturnShippingLabel',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSIESnowballJobManagementServiceDescribeReturnShippingLabelMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.DescribeReturnShippingLabel']['post']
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
          (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.DescribeReturnShippingLabel']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.DescribeReturnShippingLabel']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.DescribeReturnShippingLabel']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSIESnowballJobManagementServiceDescribeReturnShippingLabelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSIESnowballJobManagementService.DescribeReturnShippingLabel'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSIESnowballJobManagementServiceDescribeReturnShippingLabel<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.DescribeReturnShippingLabel']['post']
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
                (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.DescribeReturnShippingLabel']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.DescribeReturnShippingLabel']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.DescribeReturnShippingLabel']['post']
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
      getPostXAmzTargetAWSIESnowballJobManagementServiceDescribeReturnShippingLabelMutationOptions<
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

export function getPostXAmzTargetAWSIESnowballJobManagementServiceGetJobManifestMutationKey() {
  return [
    '#X-Amz-Target=AWSIESnowballJobManagementService.GetJobManifest',
    '/#X-Amz-Target=AWSIESnowballJobManagementService.GetJobManifest',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSIESnowballJobManagementServiceGetJobManifestMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.GetJobManifest']['post']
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
          (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.GetJobManifest']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.GetJobManifest']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.GetJobManifest']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSIESnowballJobManagementServiceGetJobManifestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSIESnowballJobManagementService.GetJobManifest'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSIESnowballJobManagementServiceGetJobManifest<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.GetJobManifest']['post']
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
                (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.GetJobManifest']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.GetJobManifest']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.GetJobManifest']['post']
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
      getPostXAmzTargetAWSIESnowballJobManagementServiceGetJobManifestMutationOptions<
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

export function getPostXAmzTargetAWSIESnowballJobManagementServiceGetJobUnlockCodeMutationKey() {
  return [
    '#X-Amz-Target=AWSIESnowballJobManagementService.GetJobUnlockCode',
    '/#X-Amz-Target=AWSIESnowballJobManagementService.GetJobUnlockCode',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSIESnowballJobManagementServiceGetJobUnlockCodeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.GetJobUnlockCode']['post']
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
          (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.GetJobUnlockCode']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.GetJobUnlockCode']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.GetJobUnlockCode']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSIESnowballJobManagementServiceGetJobUnlockCodeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSIESnowballJobManagementService.GetJobUnlockCode'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSIESnowballJobManagementServiceGetJobUnlockCode<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.GetJobUnlockCode']['post']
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
                (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.GetJobUnlockCode']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.GetJobUnlockCode']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.GetJobUnlockCode']['post']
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
      getPostXAmzTargetAWSIESnowballJobManagementServiceGetJobUnlockCodeMutationOptions<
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

export function getPostXAmzTargetAWSIESnowballJobManagementServiceGetSnowballUsageMutationKey() {
  return [
    '#X-Amz-Target=AWSIESnowballJobManagementService.GetSnowballUsage',
    '/#X-Amz-Target=AWSIESnowballJobManagementService.GetSnowballUsage',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSIESnowballJobManagementServiceGetSnowballUsageMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.GetSnowballUsage']['post']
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
          (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.GetSnowballUsage']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.GetSnowballUsage']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.GetSnowballUsage']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSIESnowballJobManagementServiceGetSnowballUsageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSIESnowballJobManagementService.GetSnowballUsage'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSIESnowballJobManagementServiceGetSnowballUsage<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.GetSnowballUsage']['post']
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
                (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.GetSnowballUsage']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.GetSnowballUsage']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.GetSnowballUsage']['post']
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
      getPostXAmzTargetAWSIESnowballJobManagementServiceGetSnowballUsageMutationOptions<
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

export function getPostXAmzTargetAWSIESnowballJobManagementServiceGetSoftwareUpdatesMutationKey() {
  return [
    '#X-Amz-Target=AWSIESnowballJobManagementService.GetSoftwareUpdates',
    '/#X-Amz-Target=AWSIESnowballJobManagementService.GetSoftwareUpdates',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSIESnowballJobManagementServiceGetSoftwareUpdatesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.GetSoftwareUpdates']['post']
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
          (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.GetSoftwareUpdates']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.GetSoftwareUpdates']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.GetSoftwareUpdates']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSIESnowballJobManagementServiceGetSoftwareUpdatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSIESnowballJobManagementService.GetSoftwareUpdates'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSIESnowballJobManagementServiceGetSoftwareUpdates<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.GetSoftwareUpdates']['post']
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
                (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.GetSoftwareUpdates']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.GetSoftwareUpdates']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.GetSoftwareUpdates']['post']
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
      getPostXAmzTargetAWSIESnowballJobManagementServiceGetSoftwareUpdatesMutationOptions<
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

export function getPostXAmzTargetAWSIESnowballJobManagementServiceListClusterJobsMutationKey() {
  return [
    '#X-Amz-Target=AWSIESnowballJobManagementService.ListClusterJobs',
    '/#X-Amz-Target=AWSIESnowballJobManagementService.ListClusterJobs',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSIESnowballJobManagementServiceListClusterJobsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.ListClusterJobs']['post']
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
          (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.ListClusterJobs']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.ListClusterJobs']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.ListClusterJobs']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSIESnowballJobManagementServiceListClusterJobsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSIESnowballJobManagementService.ListClusterJobs'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSIESnowballJobManagementServiceListClusterJobs<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.ListClusterJobs']['post']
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
                (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.ListClusterJobs']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.ListClusterJobs']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.ListClusterJobs']['post']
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
      getPostXAmzTargetAWSIESnowballJobManagementServiceListClusterJobsMutationOptions<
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

export function getPostXAmzTargetAWSIESnowballJobManagementServiceListClustersMutationKey() {
  return [
    '#X-Amz-Target=AWSIESnowballJobManagementService.ListClusters',
    '/#X-Amz-Target=AWSIESnowballJobManagementService.ListClusters',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSIESnowballJobManagementServiceListClustersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.ListClusters']['post']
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
          (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.ListClusters']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.ListClusters']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.ListClusters']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSIESnowballJobManagementServiceListClustersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSIESnowballJobManagementService.ListClusters'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSIESnowballJobManagementServiceListClusters<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.ListClusters']['post']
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
                (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.ListClusters']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.ListClusters']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.ListClusters']['post']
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
      getPostXAmzTargetAWSIESnowballJobManagementServiceListClustersMutationOptions<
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

export function getPostXAmzTargetAWSIESnowballJobManagementServiceListCompatibleImagesMutationKey() {
  return [
    '#X-Amz-Target=AWSIESnowballJobManagementService.ListCompatibleImages',
    '/#X-Amz-Target=AWSIESnowballJobManagementService.ListCompatibleImages',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSIESnowballJobManagementServiceListCompatibleImagesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.ListCompatibleImages']['post']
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
          (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.ListCompatibleImages']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.ListCompatibleImages']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.ListCompatibleImages']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSIESnowballJobManagementServiceListCompatibleImagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSIESnowballJobManagementService.ListCompatibleImages'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSIESnowballJobManagementServiceListCompatibleImages<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.ListCompatibleImages']['post']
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
                (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.ListCompatibleImages']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.ListCompatibleImages']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.ListCompatibleImages']['post']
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
      getPostXAmzTargetAWSIESnowballJobManagementServiceListCompatibleImagesMutationOptions<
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

export function getPostXAmzTargetAWSIESnowballJobManagementServiceListJobsMutationKey() {
  return [
    '#X-Amz-Target=AWSIESnowballJobManagementService.ListJobs',
    '/#X-Amz-Target=AWSIESnowballJobManagementService.ListJobs',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSIESnowballJobManagementServiceListJobsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.ListJobs']['post']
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
          (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.ListJobs']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.ListJobs']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.ListJobs']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSIESnowballJobManagementServiceListJobsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSIESnowballJobManagementService.ListJobs'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSIESnowballJobManagementServiceListJobs<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.ListJobs']['post']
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
                (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.ListJobs']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.ListJobs']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.ListJobs']['post']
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
      getPostXAmzTargetAWSIESnowballJobManagementServiceListJobsMutationOptions<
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

export function getPostXAmzTargetAWSIESnowballJobManagementServiceListLongTermPricingMutationKey() {
  return [
    '#X-Amz-Target=AWSIESnowballJobManagementService.ListLongTermPricing',
    '/#X-Amz-Target=AWSIESnowballJobManagementService.ListLongTermPricing',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSIESnowballJobManagementServiceListLongTermPricingMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.ListLongTermPricing']['post']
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
          (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.ListLongTermPricing']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.ListLongTermPricing']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.ListLongTermPricing']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSIESnowballJobManagementServiceListLongTermPricingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSIESnowballJobManagementService.ListLongTermPricing'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSIESnowballJobManagementServiceListLongTermPricing<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.ListLongTermPricing']['post']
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
                (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.ListLongTermPricing']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.ListLongTermPricing']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.ListLongTermPricing']['post']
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
      getPostXAmzTargetAWSIESnowballJobManagementServiceListLongTermPricingMutationOptions<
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

export function getPostXAmzTargetAWSIESnowballJobManagementServiceListServiceVersionsMutationKey() {
  return [
    '#X-Amz-Target=AWSIESnowballJobManagementService.ListServiceVersions',
    '/#X-Amz-Target=AWSIESnowballJobManagementService.ListServiceVersions',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSIESnowballJobManagementServiceListServiceVersionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.ListServiceVersions']['post']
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
          (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.ListServiceVersions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.ListServiceVersions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.ListServiceVersions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSIESnowballJobManagementServiceListServiceVersionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSIESnowballJobManagementService.ListServiceVersions'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSIESnowballJobManagementServiceListServiceVersions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.ListServiceVersions']['post']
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
                (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.ListServiceVersions']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.ListServiceVersions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.ListServiceVersions']['post']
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
      getPostXAmzTargetAWSIESnowballJobManagementServiceListServiceVersionsMutationOptions<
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

export function getPostXAmzTargetAWSIESnowballJobManagementServiceUpdateClusterMutationKey() {
  return [
    '#X-Amz-Target=AWSIESnowballJobManagementService.UpdateCluster',
    '/#X-Amz-Target=AWSIESnowballJobManagementService.UpdateCluster',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSIESnowballJobManagementServiceUpdateClusterMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.UpdateCluster']['post']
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
          (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.UpdateCluster']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.UpdateCluster']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.UpdateCluster']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSIESnowballJobManagementServiceUpdateClusterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSIESnowballJobManagementService.UpdateCluster'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSIESnowballJobManagementServiceUpdateCluster<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.UpdateCluster']['post']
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
                (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.UpdateCluster']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.UpdateCluster']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.UpdateCluster']['post']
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
      getPostXAmzTargetAWSIESnowballJobManagementServiceUpdateClusterMutationOptions<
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

export function getPostXAmzTargetAWSIESnowballJobManagementServiceUpdateJobMutationKey() {
  return [
    '#X-Amz-Target=AWSIESnowballJobManagementService.UpdateJob',
    '/#X-Amz-Target=AWSIESnowballJobManagementService.UpdateJob',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSIESnowballJobManagementServiceUpdateJobMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.UpdateJob']['post']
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
          (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.UpdateJob']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.UpdateJob']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.UpdateJob']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSIESnowballJobManagementServiceUpdateJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSIESnowballJobManagementService.UpdateJob'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSIESnowballJobManagementServiceUpdateJob<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.UpdateJob']['post']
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
                (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.UpdateJob']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.UpdateJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.UpdateJob']['post']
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
      getPostXAmzTargetAWSIESnowballJobManagementServiceUpdateJobMutationOptions<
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

export function getPostXAmzTargetAWSIESnowballJobManagementServiceUpdateJobShipmentStateMutationKey() {
  return [
    '#X-Amz-Target=AWSIESnowballJobManagementService.UpdateJobShipmentState',
    '/#X-Amz-Target=AWSIESnowballJobManagementService.UpdateJobShipmentState',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSIESnowballJobManagementServiceUpdateJobShipmentStateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.UpdateJobShipmentState']['post']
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
          (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.UpdateJobShipmentState']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.UpdateJobShipmentState']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.UpdateJobShipmentState']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSIESnowballJobManagementServiceUpdateJobShipmentStateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSIESnowballJobManagementService.UpdateJobShipmentState'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSIESnowballJobManagementServiceUpdateJobShipmentState<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.UpdateJobShipmentState']['post']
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
                (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.UpdateJobShipmentState']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.UpdateJobShipmentState']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.UpdateJobShipmentState']['post']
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
      getPostXAmzTargetAWSIESnowballJobManagementServiceUpdateJobShipmentStateMutationOptions<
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

export function getPostXAmzTargetAWSIESnowballJobManagementServiceUpdateLongTermPricingMutationKey() {
  return [
    '#X-Amz-Target=AWSIESnowballJobManagementService.UpdateLongTermPricing',
    '/#X-Amz-Target=AWSIESnowballJobManagementService.UpdateLongTermPricing',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSIESnowballJobManagementServiceUpdateLongTermPricingMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.UpdateLongTermPricing']['post']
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
          (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.UpdateLongTermPricing']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.UpdateLongTermPricing']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.UpdateLongTermPricing']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSIESnowballJobManagementServiceUpdateLongTermPricingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSIESnowballJobManagementService.UpdateLongTermPricing'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSIESnowballJobManagementServiceUpdateLongTermPricing<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.UpdateLongTermPricing']['post']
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
                (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.UpdateLongTermPricing']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.UpdateLongTermPricing']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.UpdateLongTermPricing']['post']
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
      getPostXAmzTargetAWSIESnowballJobManagementServiceUpdateLongTermPricingMutationOptions<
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
