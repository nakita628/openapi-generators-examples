import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getXAmzTargetResourceGroupsTaggingAPI20170126DescribeReportCreationKey() {
  return ['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.DescribeReportCreation'] as const
}

export function getXAmzTargetResourceGroupsTaggingAPI20170126GetComplianceSummaryKey() {
  return ['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.GetComplianceSummary'] as const
}

export function getXAmzTargetResourceGroupsTaggingAPI20170126GetResourcesKey() {
  return ['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.GetResources'] as const
}

export function getXAmzTargetResourceGroupsTaggingAPI20170126GetTagKeysKey() {
  return ['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.GetTagKeys'] as const
}

export function getXAmzTargetResourceGroupsTaggingAPI20170126GetTagValuesKey() {
  return ['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.GetTagValues'] as const
}

export function getXAmzTargetResourceGroupsTaggingAPI20170126StartReportCreationKey() {
  return ['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.StartReportCreation'] as const
}

export function getXAmzTargetResourceGroupsTaggingAPI20170126TagResourcesKey() {
  return ['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.TagResources'] as const
}

export function getXAmzTargetResourceGroupsTaggingAPI20170126UntagResourcesKey() {
  return ['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.UntagResources'] as const
}

export function getPostXAmzTargetResourceGroupsTaggingAPI20170126DescribeReportCreationKey() {
  return [
    '#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.DescribeReportCreation',
    '/#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.DescribeReportCreation',
    'POST',
  ] as const
}

export function usePostXAmzTargetResourceGroupsTaggingAPI20170126DescribeReportCreation<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.DescribeReportCreation']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.DescribeReportCreation']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.DescribeReportCreation']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.DescribeReportCreation']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetResourceGroupsTaggingAPI20170126DescribeReportCreationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.DescribeReportCreation']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.DescribeReportCreation']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.DescribeReportCreation']['post']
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
              (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.DescribeReportCreation']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.DescribeReportCreation']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.DescribeReportCreation'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetResourceGroupsTaggingAPI20170126GetComplianceSummaryKey() {
  return [
    '#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.GetComplianceSummary',
    '/#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.GetComplianceSummary',
    'POST',
  ] as const
}

export function usePostXAmzTargetResourceGroupsTaggingAPI20170126GetComplianceSummary<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.GetComplianceSummary']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.GetComplianceSummary']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.GetComplianceSummary']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.GetComplianceSummary']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetResourceGroupsTaggingAPI20170126GetComplianceSummaryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.GetComplianceSummary']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.GetComplianceSummary']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.GetComplianceSummary']['post']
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
              (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.GetComplianceSummary']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.GetComplianceSummary']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.GetComplianceSummary'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetResourceGroupsTaggingAPI20170126GetResourcesKey() {
  return [
    '#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.GetResources',
    '/#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.GetResources',
    'POST',
  ] as const
}

export function usePostXAmzTargetResourceGroupsTaggingAPI20170126GetResources<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.GetResources']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.GetResources']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.GetResources']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.GetResources']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetResourceGroupsTaggingAPI20170126GetResourcesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.GetResources']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.GetResources']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.GetResources']['post']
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
              (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.GetResources']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.GetResources']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.GetResources'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetResourceGroupsTaggingAPI20170126GetTagKeysKey() {
  return [
    '#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.GetTagKeys',
    '/#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.GetTagKeys',
    'POST',
  ] as const
}

export function usePostXAmzTargetResourceGroupsTaggingAPI20170126GetTagKeys<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.GetTagKeys']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.GetTagKeys']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.GetTagKeys']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.GetTagKeys']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetResourceGroupsTaggingAPI20170126GetTagKeysKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.GetTagKeys']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.GetTagKeys']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.GetTagKeys']['post']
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
              (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.GetTagKeys']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.GetTagKeys']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.GetTagKeys'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetResourceGroupsTaggingAPI20170126GetTagValuesKey() {
  return [
    '#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.GetTagValues',
    '/#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.GetTagValues',
    'POST',
  ] as const
}

export function usePostXAmzTargetResourceGroupsTaggingAPI20170126GetTagValues<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.GetTagValues']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.GetTagValues']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.GetTagValues']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.GetTagValues']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetResourceGroupsTaggingAPI20170126GetTagValuesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.GetTagValues']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.GetTagValues']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.GetTagValues']['post']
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
              (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.GetTagValues']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.GetTagValues']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.GetTagValues'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetResourceGroupsTaggingAPI20170126StartReportCreationKey() {
  return [
    '#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.StartReportCreation',
    '/#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.StartReportCreation',
    'POST',
  ] as const
}

export function usePostXAmzTargetResourceGroupsTaggingAPI20170126StartReportCreation<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.StartReportCreation']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.StartReportCreation']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.StartReportCreation']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.StartReportCreation']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetResourceGroupsTaggingAPI20170126StartReportCreationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.StartReportCreation']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.StartReportCreation']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.StartReportCreation']['post']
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
              (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.StartReportCreation']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.StartReportCreation']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.StartReportCreation'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetResourceGroupsTaggingAPI20170126TagResourcesKey() {
  return [
    '#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.TagResources',
    '/#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.TagResources',
    'POST',
  ] as const
}

export function usePostXAmzTargetResourceGroupsTaggingAPI20170126TagResources<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.TagResources']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.TagResources']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.TagResources']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.TagResources']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetResourceGroupsTaggingAPI20170126TagResourcesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.TagResources']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.TagResources']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.TagResources']['post']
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
              (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.TagResources']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.TagResources']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.TagResources'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetResourceGroupsTaggingAPI20170126UntagResourcesKey() {
  return [
    '#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.UntagResources',
    '/#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.UntagResources',
    'POST',
  ] as const
}

export function usePostXAmzTargetResourceGroupsTaggingAPI20170126UntagResources<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.UntagResources']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.UntagResources']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.UntagResources']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.UntagResources']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetResourceGroupsTaggingAPI20170126UntagResourcesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.UntagResources']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.UntagResources']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.UntagResources']['post']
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
              (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.UntagResources']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.UntagResources']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.UntagResources'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
