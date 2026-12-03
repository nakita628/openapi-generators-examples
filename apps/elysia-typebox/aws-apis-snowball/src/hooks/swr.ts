import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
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

export function getPostXAmzTargetAWSIESnowballJobManagementServiceCancelClusterKey() {
  return [
    '#X-Amz-Target=AWSIESnowballJobManagementService.CancelCluster',
    '/#X-Amz-Target=AWSIESnowballJobManagementService.CancelCluster',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSIESnowballJobManagementServiceCancelCluster<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.CancelCluster']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.CancelCluster']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.CancelCluster']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.CancelCluster']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSIESnowballJobManagementServiceCancelClusterKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.CancelCluster']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.CancelCluster']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.CancelCluster']['post']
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
              (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.CancelCluster']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.CancelCluster']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSIESnowballJobManagementService.CancelCluster'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSIESnowballJobManagementServiceCancelJobKey() {
  return [
    '#X-Amz-Target=AWSIESnowballJobManagementService.CancelJob',
    '/#X-Amz-Target=AWSIESnowballJobManagementService.CancelJob',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSIESnowballJobManagementServiceCancelJob<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.CancelJob']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.CancelJob']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.CancelJob']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.CancelJob']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSIESnowballJobManagementServiceCancelJobKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.CancelJob']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.CancelJob']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.CancelJob']['post']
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
              (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.CancelJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.CancelJob']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSIESnowballJobManagementService.CancelJob'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSIESnowballJobManagementServiceCreateAddressKey() {
  return [
    '#X-Amz-Target=AWSIESnowballJobManagementService.CreateAddress',
    '/#X-Amz-Target=AWSIESnowballJobManagementService.CreateAddress',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSIESnowballJobManagementServiceCreateAddress<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.CreateAddress']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.CreateAddress']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.CreateAddress']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.CreateAddress']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSIESnowballJobManagementServiceCreateAddressKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.CreateAddress']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.CreateAddress']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.CreateAddress']['post']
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
              (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.CreateAddress']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.CreateAddress']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSIESnowballJobManagementService.CreateAddress'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSIESnowballJobManagementServiceCreateClusterKey() {
  return [
    '#X-Amz-Target=AWSIESnowballJobManagementService.CreateCluster',
    '/#X-Amz-Target=AWSIESnowballJobManagementService.CreateCluster',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSIESnowballJobManagementServiceCreateCluster<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.CreateCluster']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.CreateCluster']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.CreateCluster']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.CreateCluster']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSIESnowballJobManagementServiceCreateClusterKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.CreateCluster']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.CreateCluster']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.CreateCluster']['post']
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
              (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.CreateCluster']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.CreateCluster']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSIESnowballJobManagementService.CreateCluster'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSIESnowballJobManagementServiceCreateJobKey() {
  return [
    '#X-Amz-Target=AWSIESnowballJobManagementService.CreateJob',
    '/#X-Amz-Target=AWSIESnowballJobManagementService.CreateJob',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSIESnowballJobManagementServiceCreateJob<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.CreateJob']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.CreateJob']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.CreateJob']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.CreateJob']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSIESnowballJobManagementServiceCreateJobKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.CreateJob']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.CreateJob']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.CreateJob']['post']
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
              (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.CreateJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.CreateJob']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSIESnowballJobManagementService.CreateJob'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSIESnowballJobManagementServiceCreateLongTermPricingKey() {
  return [
    '#X-Amz-Target=AWSIESnowballJobManagementService.CreateLongTermPricing',
    '/#X-Amz-Target=AWSIESnowballJobManagementService.CreateLongTermPricing',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSIESnowballJobManagementServiceCreateLongTermPricing<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.CreateLongTermPricing']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.CreateLongTermPricing']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.CreateLongTermPricing']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.CreateLongTermPricing']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSIESnowballJobManagementServiceCreateLongTermPricingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.CreateLongTermPricing']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.CreateLongTermPricing']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.CreateLongTermPricing']['post']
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
              (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.CreateLongTermPricing']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.CreateLongTermPricing']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSIESnowballJobManagementService.CreateLongTermPricing'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSIESnowballJobManagementServiceCreateReturnShippingLabelKey() {
  return [
    '#X-Amz-Target=AWSIESnowballJobManagementService.CreateReturnShippingLabel',
    '/#X-Amz-Target=AWSIESnowballJobManagementService.CreateReturnShippingLabel',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSIESnowballJobManagementServiceCreateReturnShippingLabel<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.CreateReturnShippingLabel']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.CreateReturnShippingLabel']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.CreateReturnShippingLabel']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.CreateReturnShippingLabel']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSIESnowballJobManagementServiceCreateReturnShippingLabelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.CreateReturnShippingLabel']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.CreateReturnShippingLabel']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.CreateReturnShippingLabel']['post']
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
              (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.CreateReturnShippingLabel']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.CreateReturnShippingLabel']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSIESnowballJobManagementService.CreateReturnShippingLabel'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSIESnowballJobManagementServiceDescribeAddressKey() {
  return [
    '#X-Amz-Target=AWSIESnowballJobManagementService.DescribeAddress',
    '/#X-Amz-Target=AWSIESnowballJobManagementService.DescribeAddress',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSIESnowballJobManagementServiceDescribeAddress<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.DescribeAddress']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.DescribeAddress']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.DescribeAddress']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.DescribeAddress']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSIESnowballJobManagementServiceDescribeAddressKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.DescribeAddress']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.DescribeAddress']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.DescribeAddress']['post']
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
              (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.DescribeAddress']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.DescribeAddress']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSIESnowballJobManagementService.DescribeAddress'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSIESnowballJobManagementServiceDescribeAddressesKey() {
  return [
    '#X-Amz-Target=AWSIESnowballJobManagementService.DescribeAddresses',
    '/#X-Amz-Target=AWSIESnowballJobManagementService.DescribeAddresses',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSIESnowballJobManagementServiceDescribeAddresses<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.DescribeAddresses']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.DescribeAddresses']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.DescribeAddresses']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.DescribeAddresses']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSIESnowballJobManagementServiceDescribeAddressesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.DescribeAddresses']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.DescribeAddresses']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.DescribeAddresses']['post']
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
              (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.DescribeAddresses']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.DescribeAddresses']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSIESnowballJobManagementService.DescribeAddresses'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSIESnowballJobManagementServiceDescribeClusterKey() {
  return [
    '#X-Amz-Target=AWSIESnowballJobManagementService.DescribeCluster',
    '/#X-Amz-Target=AWSIESnowballJobManagementService.DescribeCluster',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSIESnowballJobManagementServiceDescribeCluster<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.DescribeCluster']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.DescribeCluster']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.DescribeCluster']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.DescribeCluster']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSIESnowballJobManagementServiceDescribeClusterKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.DescribeCluster']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.DescribeCluster']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.DescribeCluster']['post']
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
              (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.DescribeCluster']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.DescribeCluster']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSIESnowballJobManagementService.DescribeCluster'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSIESnowballJobManagementServiceDescribeJobKey() {
  return [
    '#X-Amz-Target=AWSIESnowballJobManagementService.DescribeJob',
    '/#X-Amz-Target=AWSIESnowballJobManagementService.DescribeJob',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSIESnowballJobManagementServiceDescribeJob<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.DescribeJob']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.DescribeJob']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.DescribeJob']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.DescribeJob']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSIESnowballJobManagementServiceDescribeJobKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.DescribeJob']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.DescribeJob']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.DescribeJob']['post']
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
              (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.DescribeJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.DescribeJob']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSIESnowballJobManagementService.DescribeJob'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSIESnowballJobManagementServiceDescribeReturnShippingLabelKey() {
  return [
    '#X-Amz-Target=AWSIESnowballJobManagementService.DescribeReturnShippingLabel',
    '/#X-Amz-Target=AWSIESnowballJobManagementService.DescribeReturnShippingLabel',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSIESnowballJobManagementServiceDescribeReturnShippingLabel<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.DescribeReturnShippingLabel']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.DescribeReturnShippingLabel']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.DescribeReturnShippingLabel']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.DescribeReturnShippingLabel']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSIESnowballJobManagementServiceDescribeReturnShippingLabelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.DescribeReturnShippingLabel']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.DescribeReturnShippingLabel']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.DescribeReturnShippingLabel']['post']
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
              (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.DescribeReturnShippingLabel']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.DescribeReturnShippingLabel']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSIESnowballJobManagementService.DescribeReturnShippingLabel'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSIESnowballJobManagementServiceGetJobManifestKey() {
  return [
    '#X-Amz-Target=AWSIESnowballJobManagementService.GetJobManifest',
    '/#X-Amz-Target=AWSIESnowballJobManagementService.GetJobManifest',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSIESnowballJobManagementServiceGetJobManifest<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.GetJobManifest']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.GetJobManifest']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.GetJobManifest']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.GetJobManifest']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSIESnowballJobManagementServiceGetJobManifestKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.GetJobManifest']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.GetJobManifest']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.GetJobManifest']['post']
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
              (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.GetJobManifest']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.GetJobManifest']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSIESnowballJobManagementService.GetJobManifest'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSIESnowballJobManagementServiceGetJobUnlockCodeKey() {
  return [
    '#X-Amz-Target=AWSIESnowballJobManagementService.GetJobUnlockCode',
    '/#X-Amz-Target=AWSIESnowballJobManagementService.GetJobUnlockCode',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSIESnowballJobManagementServiceGetJobUnlockCode<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.GetJobUnlockCode']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.GetJobUnlockCode']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.GetJobUnlockCode']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.GetJobUnlockCode']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSIESnowballJobManagementServiceGetJobUnlockCodeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.GetJobUnlockCode']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.GetJobUnlockCode']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.GetJobUnlockCode']['post']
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
              (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.GetJobUnlockCode']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.GetJobUnlockCode']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSIESnowballJobManagementService.GetJobUnlockCode'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSIESnowballJobManagementServiceGetSnowballUsageKey() {
  return [
    '#X-Amz-Target=AWSIESnowballJobManagementService.GetSnowballUsage',
    '/#X-Amz-Target=AWSIESnowballJobManagementService.GetSnowballUsage',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSIESnowballJobManagementServiceGetSnowballUsage<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.GetSnowballUsage']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.GetSnowballUsage']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.GetSnowballUsage']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.GetSnowballUsage']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSIESnowballJobManagementServiceGetSnowballUsageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.GetSnowballUsage']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.GetSnowballUsage']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.GetSnowballUsage']['post']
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
              (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.GetSnowballUsage']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.GetSnowballUsage']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSIESnowballJobManagementService.GetSnowballUsage'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSIESnowballJobManagementServiceGetSoftwareUpdatesKey() {
  return [
    '#X-Amz-Target=AWSIESnowballJobManagementService.GetSoftwareUpdates',
    '/#X-Amz-Target=AWSIESnowballJobManagementService.GetSoftwareUpdates',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSIESnowballJobManagementServiceGetSoftwareUpdates<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.GetSoftwareUpdates']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.GetSoftwareUpdates']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.GetSoftwareUpdates']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.GetSoftwareUpdates']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSIESnowballJobManagementServiceGetSoftwareUpdatesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.GetSoftwareUpdates']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.GetSoftwareUpdates']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.GetSoftwareUpdates']['post']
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
              (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.GetSoftwareUpdates']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.GetSoftwareUpdates']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSIESnowballJobManagementService.GetSoftwareUpdates'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSIESnowballJobManagementServiceListClusterJobsKey() {
  return [
    '#X-Amz-Target=AWSIESnowballJobManagementService.ListClusterJobs',
    '/#X-Amz-Target=AWSIESnowballJobManagementService.ListClusterJobs',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSIESnowballJobManagementServiceListClusterJobs<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.ListClusterJobs']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.ListClusterJobs']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.ListClusterJobs']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.ListClusterJobs']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSIESnowballJobManagementServiceListClusterJobsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.ListClusterJobs']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.ListClusterJobs']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.ListClusterJobs']['post']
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
              (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.ListClusterJobs']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.ListClusterJobs']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSIESnowballJobManagementService.ListClusterJobs'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSIESnowballJobManagementServiceListClustersKey() {
  return [
    '#X-Amz-Target=AWSIESnowballJobManagementService.ListClusters',
    '/#X-Amz-Target=AWSIESnowballJobManagementService.ListClusters',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSIESnowballJobManagementServiceListClusters<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.ListClusters']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.ListClusters']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.ListClusters']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.ListClusters']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSIESnowballJobManagementServiceListClustersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.ListClusters']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.ListClusters']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.ListClusters']['post']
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
              (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.ListClusters']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.ListClusters']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSIESnowballJobManagementService.ListClusters'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSIESnowballJobManagementServiceListCompatibleImagesKey() {
  return [
    '#X-Amz-Target=AWSIESnowballJobManagementService.ListCompatibleImages',
    '/#X-Amz-Target=AWSIESnowballJobManagementService.ListCompatibleImages',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSIESnowballJobManagementServiceListCompatibleImages<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.ListCompatibleImages']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.ListCompatibleImages']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.ListCompatibleImages']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.ListCompatibleImages']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSIESnowballJobManagementServiceListCompatibleImagesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.ListCompatibleImages']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.ListCompatibleImages']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.ListCompatibleImages']['post']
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
              (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.ListCompatibleImages']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.ListCompatibleImages']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSIESnowballJobManagementService.ListCompatibleImages'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSIESnowballJobManagementServiceListJobsKey() {
  return [
    '#X-Amz-Target=AWSIESnowballJobManagementService.ListJobs',
    '/#X-Amz-Target=AWSIESnowballJobManagementService.ListJobs',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSIESnowballJobManagementServiceListJobs<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.ListJobs']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.ListJobs']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.ListJobs']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.ListJobs']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSIESnowballJobManagementServiceListJobsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.ListJobs']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.ListJobs']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.ListJobs']['post']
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
              (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.ListJobs']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.ListJobs']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSIESnowballJobManagementService.ListJobs'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSIESnowballJobManagementServiceListLongTermPricingKey() {
  return [
    '#X-Amz-Target=AWSIESnowballJobManagementService.ListLongTermPricing',
    '/#X-Amz-Target=AWSIESnowballJobManagementService.ListLongTermPricing',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSIESnowballJobManagementServiceListLongTermPricing<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.ListLongTermPricing']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.ListLongTermPricing']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.ListLongTermPricing']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.ListLongTermPricing']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSIESnowballJobManagementServiceListLongTermPricingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.ListLongTermPricing']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.ListLongTermPricing']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.ListLongTermPricing']['post']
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
              (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.ListLongTermPricing']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.ListLongTermPricing']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSIESnowballJobManagementService.ListLongTermPricing'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSIESnowballJobManagementServiceListServiceVersionsKey() {
  return [
    '#X-Amz-Target=AWSIESnowballJobManagementService.ListServiceVersions',
    '/#X-Amz-Target=AWSIESnowballJobManagementService.ListServiceVersions',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSIESnowballJobManagementServiceListServiceVersions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.ListServiceVersions']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.ListServiceVersions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.ListServiceVersions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.ListServiceVersions']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSIESnowballJobManagementServiceListServiceVersionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.ListServiceVersions']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.ListServiceVersions']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.ListServiceVersions']['post']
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
              (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.ListServiceVersions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.ListServiceVersions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSIESnowballJobManagementService.ListServiceVersions'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSIESnowballJobManagementServiceUpdateClusterKey() {
  return [
    '#X-Amz-Target=AWSIESnowballJobManagementService.UpdateCluster',
    '/#X-Amz-Target=AWSIESnowballJobManagementService.UpdateCluster',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSIESnowballJobManagementServiceUpdateCluster<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.UpdateCluster']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.UpdateCluster']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.UpdateCluster']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.UpdateCluster']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSIESnowballJobManagementServiceUpdateClusterKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.UpdateCluster']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.UpdateCluster']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.UpdateCluster']['post']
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
              (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.UpdateCluster']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.UpdateCluster']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSIESnowballJobManagementService.UpdateCluster'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSIESnowballJobManagementServiceUpdateJobKey() {
  return [
    '#X-Amz-Target=AWSIESnowballJobManagementService.UpdateJob',
    '/#X-Amz-Target=AWSIESnowballJobManagementService.UpdateJob',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSIESnowballJobManagementServiceUpdateJob<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.UpdateJob']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.UpdateJob']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.UpdateJob']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.UpdateJob']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSIESnowballJobManagementServiceUpdateJobKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.UpdateJob']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.UpdateJob']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.UpdateJob']['post']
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
              (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.UpdateJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.UpdateJob']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSIESnowballJobManagementService.UpdateJob'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSIESnowballJobManagementServiceUpdateJobShipmentStateKey() {
  return [
    '#X-Amz-Target=AWSIESnowballJobManagementService.UpdateJobShipmentState',
    '/#X-Amz-Target=AWSIESnowballJobManagementService.UpdateJobShipmentState',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSIESnowballJobManagementServiceUpdateJobShipmentState<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.UpdateJobShipmentState']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.UpdateJobShipmentState']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.UpdateJobShipmentState']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.UpdateJobShipmentState']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSIESnowballJobManagementServiceUpdateJobShipmentStateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.UpdateJobShipmentState']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.UpdateJobShipmentState']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.UpdateJobShipmentState']['post']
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
              (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.UpdateJobShipmentState']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.UpdateJobShipmentState']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSIESnowballJobManagementService.UpdateJobShipmentState'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSIESnowballJobManagementServiceUpdateLongTermPricingKey() {
  return [
    '#X-Amz-Target=AWSIESnowballJobManagementService.UpdateLongTermPricing',
    '/#X-Amz-Target=AWSIESnowballJobManagementService.UpdateLongTermPricing',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSIESnowballJobManagementServiceUpdateLongTermPricing<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.UpdateLongTermPricing']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.UpdateLongTermPricing']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.UpdateLongTermPricing']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.UpdateLongTermPricing']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSIESnowballJobManagementServiceUpdateLongTermPricingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.UpdateLongTermPricing']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.UpdateLongTermPricing']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.UpdateLongTermPricing']['post']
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
              (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.UpdateLongTermPricing']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSIESnowballJobManagementService.UpdateLongTermPricing']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSIESnowballJobManagementService.UpdateLongTermPricing'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
