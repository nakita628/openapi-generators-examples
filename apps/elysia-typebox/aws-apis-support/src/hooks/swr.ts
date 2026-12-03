import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getXAmzTargetAWSSupport20130415AddAttachmentsToSetKey() {
  return ['#X-Amz-Target=AWSSupport_20130415.AddAttachmentsToSet'] as const
}

export function getXAmzTargetAWSSupport20130415AddCommunicationToCaseKey() {
  return ['#X-Amz-Target=AWSSupport_20130415.AddCommunicationToCase'] as const
}

export function getXAmzTargetAWSSupport20130415CreateCaseKey() {
  return ['#X-Amz-Target=AWSSupport_20130415.CreateCase'] as const
}

export function getXAmzTargetAWSSupport20130415DescribeAttachmentKey() {
  return ['#X-Amz-Target=AWSSupport_20130415.DescribeAttachment'] as const
}

export function getXAmzTargetAWSSupport20130415DescribeCasesKey() {
  return ['#X-Amz-Target=AWSSupport_20130415.DescribeCases'] as const
}

export function getXAmzTargetAWSSupport20130415DescribeCommunicationsKey() {
  return ['#X-Amz-Target=AWSSupport_20130415.DescribeCommunications'] as const
}

export function getXAmzTargetAWSSupport20130415DescribeServicesKey() {
  return ['#X-Amz-Target=AWSSupport_20130415.DescribeServices'] as const
}

export function getXAmzTargetAWSSupport20130415DescribeSeverityLevelsKey() {
  return ['#X-Amz-Target=AWSSupport_20130415.DescribeSeverityLevels'] as const
}

export function getXAmzTargetAWSSupport20130415DescribeTrustedAdvisorCheckRefreshStatusesKey() {
  return ['#X-Amz-Target=AWSSupport_20130415.DescribeTrustedAdvisorCheckRefreshStatuses'] as const
}

export function getXAmzTargetAWSSupport20130415DescribeTrustedAdvisorCheckResultKey() {
  return ['#X-Amz-Target=AWSSupport_20130415.DescribeTrustedAdvisorCheckResult'] as const
}

export function getXAmzTargetAWSSupport20130415DescribeTrustedAdvisorCheckSummariesKey() {
  return ['#X-Amz-Target=AWSSupport_20130415.DescribeTrustedAdvisorCheckSummaries'] as const
}

export function getXAmzTargetAWSSupport20130415DescribeTrustedAdvisorChecksKey() {
  return ['#X-Amz-Target=AWSSupport_20130415.DescribeTrustedAdvisorChecks'] as const
}

export function getXAmzTargetAWSSupport20130415RefreshTrustedAdvisorCheckKey() {
  return ['#X-Amz-Target=AWSSupport_20130415.RefreshTrustedAdvisorCheck'] as const
}

export function getXAmzTargetAWSSupport20130415ResolveCaseKey() {
  return ['#X-Amz-Target=AWSSupport_20130415.ResolveCase'] as const
}

export function getPostXAmzTargetAWSSupport20130415AddAttachmentsToSetKey() {
  return [
    '#X-Amz-Target=AWSSupport_20130415.AddAttachmentsToSet',
    '/#X-Amz-Target=AWSSupport_20130415.AddAttachmentsToSet',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSSupport20130415AddAttachmentsToSet<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSSupport_20130415.AddAttachmentsToSet']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSSupport_20130415.AddAttachmentsToSet']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSSupport_20130415.AddAttachmentsToSet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSSupport_20130415.AddAttachmentsToSet']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSSupport20130415AddAttachmentsToSetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSSupport_20130415.AddAttachmentsToSet']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSSupport_20130415.AddAttachmentsToSet']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSSupport_20130415.AddAttachmentsToSet']['post']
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
              (typeof client)['#X-Amz-Target=AWSSupport_20130415.AddAttachmentsToSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSSupport_20130415.AddAttachmentsToSet']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSSupport_20130415.AddAttachmentsToSet'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSSupport20130415AddCommunicationToCaseKey() {
  return [
    '#X-Amz-Target=AWSSupport_20130415.AddCommunicationToCase',
    '/#X-Amz-Target=AWSSupport_20130415.AddCommunicationToCase',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSSupport20130415AddCommunicationToCase<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSSupport_20130415.AddCommunicationToCase']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSSupport_20130415.AddCommunicationToCase']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSSupport_20130415.AddCommunicationToCase']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSSupport_20130415.AddCommunicationToCase']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSSupport20130415AddCommunicationToCaseKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSSupport_20130415.AddCommunicationToCase']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSSupport_20130415.AddCommunicationToCase']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSSupport_20130415.AddCommunicationToCase']['post']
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
              (typeof client)['#X-Amz-Target=AWSSupport_20130415.AddCommunicationToCase']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSSupport_20130415.AddCommunicationToCase']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSSupport_20130415.AddCommunicationToCase'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSSupport20130415CreateCaseKey() {
  return [
    '#X-Amz-Target=AWSSupport_20130415.CreateCase',
    '/#X-Amz-Target=AWSSupport_20130415.CreateCase',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSSupport20130415CreateCase<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSSupport_20130415.CreateCase']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSSupport_20130415.CreateCase']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSSupport_20130415.CreateCase']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSSupport_20130415.CreateCase']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSSupport20130415CreateCaseKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSSupport_20130415.CreateCase']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSSupport_20130415.CreateCase']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSSupport_20130415.CreateCase']['post']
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
              (typeof client)['#X-Amz-Target=AWSSupport_20130415.CreateCase']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSSupport_20130415.CreateCase']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSSupport_20130415.CreateCase'].post(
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

export function getPostXAmzTargetAWSSupport20130415DescribeAttachmentKey() {
  return [
    '#X-Amz-Target=AWSSupport_20130415.DescribeAttachment',
    '/#X-Amz-Target=AWSSupport_20130415.DescribeAttachment',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSSupport20130415DescribeAttachment<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeAttachment']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeAttachment']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeAttachment']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeAttachment']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSSupport20130415DescribeAttachmentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeAttachment']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeAttachment']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeAttachment']['post']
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
              (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeAttachment']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeAttachment']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSSupport_20130415.DescribeAttachment'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSSupport20130415DescribeCasesKey() {
  return [
    '#X-Amz-Target=AWSSupport_20130415.DescribeCases',
    '/#X-Amz-Target=AWSSupport_20130415.DescribeCases',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSSupport20130415DescribeCases<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeCases']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeCases']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeCases']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeCases']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSSupport20130415DescribeCasesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeCases']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeCases']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeCases']['post']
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
              (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeCases']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeCases']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSSupport_20130415.DescribeCases'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSSupport20130415DescribeCommunicationsKey() {
  return [
    '#X-Amz-Target=AWSSupport_20130415.DescribeCommunications',
    '/#X-Amz-Target=AWSSupport_20130415.DescribeCommunications',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSSupport20130415DescribeCommunications<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeCommunications']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeCommunications']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeCommunications']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeCommunications']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSSupport20130415DescribeCommunicationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeCommunications']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeCommunications']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeCommunications']['post']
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
              (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeCommunications']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeCommunications']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSSupport_20130415.DescribeCommunications'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSSupport20130415DescribeServicesKey() {
  return [
    '#X-Amz-Target=AWSSupport_20130415.DescribeServices',
    '/#X-Amz-Target=AWSSupport_20130415.DescribeServices',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSSupport20130415DescribeServices<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeServices']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeServices']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeServices']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeServices']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSSupport20130415DescribeServicesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeServices']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeServices']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeServices']['post']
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
              (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeServices']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeServices']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSSupport_20130415.DescribeServices'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSSupport20130415DescribeSeverityLevelsKey() {
  return [
    '#X-Amz-Target=AWSSupport_20130415.DescribeSeverityLevels',
    '/#X-Amz-Target=AWSSupport_20130415.DescribeSeverityLevels',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSSupport20130415DescribeSeverityLevels<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeSeverityLevels']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeSeverityLevels']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeSeverityLevels']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeSeverityLevels']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSSupport20130415DescribeSeverityLevelsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeSeverityLevels']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeSeverityLevels']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeSeverityLevels']['post']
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
              (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeSeverityLevels']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeSeverityLevels']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSSupport_20130415.DescribeSeverityLevels'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSSupport20130415DescribeTrustedAdvisorCheckRefreshStatusesKey() {
  return [
    '#X-Amz-Target=AWSSupport_20130415.DescribeTrustedAdvisorCheckRefreshStatuses',
    '/#X-Amz-Target=AWSSupport_20130415.DescribeTrustedAdvisorCheckRefreshStatuses',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSSupport20130415DescribeTrustedAdvisorCheckRefreshStatuses<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeTrustedAdvisorCheckRefreshStatuses']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeTrustedAdvisorCheckRefreshStatuses']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeTrustedAdvisorCheckRefreshStatuses']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeTrustedAdvisorCheckRefreshStatuses']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSSupport20130415DescribeTrustedAdvisorCheckRefreshStatusesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeTrustedAdvisorCheckRefreshStatuses']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeTrustedAdvisorCheckRefreshStatuses']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeTrustedAdvisorCheckRefreshStatuses']['post']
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
              (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeTrustedAdvisorCheckRefreshStatuses']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeTrustedAdvisorCheckRefreshStatuses']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSSupport_20130415.DescribeTrustedAdvisorCheckRefreshStatuses'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSSupport20130415DescribeTrustedAdvisorCheckResultKey() {
  return [
    '#X-Amz-Target=AWSSupport_20130415.DescribeTrustedAdvisorCheckResult',
    '/#X-Amz-Target=AWSSupport_20130415.DescribeTrustedAdvisorCheckResult',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSSupport20130415DescribeTrustedAdvisorCheckResult<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeTrustedAdvisorCheckResult']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeTrustedAdvisorCheckResult']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeTrustedAdvisorCheckResult']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeTrustedAdvisorCheckResult']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSSupport20130415DescribeTrustedAdvisorCheckResultKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeTrustedAdvisorCheckResult']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeTrustedAdvisorCheckResult']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeTrustedAdvisorCheckResult']['post']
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
              (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeTrustedAdvisorCheckResult']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeTrustedAdvisorCheckResult']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSSupport_20130415.DescribeTrustedAdvisorCheckResult'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSSupport20130415DescribeTrustedAdvisorCheckSummariesKey() {
  return [
    '#X-Amz-Target=AWSSupport_20130415.DescribeTrustedAdvisorCheckSummaries',
    '/#X-Amz-Target=AWSSupport_20130415.DescribeTrustedAdvisorCheckSummaries',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSSupport20130415DescribeTrustedAdvisorCheckSummaries<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeTrustedAdvisorCheckSummaries']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeTrustedAdvisorCheckSummaries']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeTrustedAdvisorCheckSummaries']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeTrustedAdvisorCheckSummaries']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSSupport20130415DescribeTrustedAdvisorCheckSummariesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeTrustedAdvisorCheckSummaries']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeTrustedAdvisorCheckSummaries']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeTrustedAdvisorCheckSummaries']['post']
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
              (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeTrustedAdvisorCheckSummaries']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeTrustedAdvisorCheckSummaries']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSSupport_20130415.DescribeTrustedAdvisorCheckSummaries'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSSupport20130415DescribeTrustedAdvisorChecksKey() {
  return [
    '#X-Amz-Target=AWSSupport_20130415.DescribeTrustedAdvisorChecks',
    '/#X-Amz-Target=AWSSupport_20130415.DescribeTrustedAdvisorChecks',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSSupport20130415DescribeTrustedAdvisorChecks<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeTrustedAdvisorChecks']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeTrustedAdvisorChecks']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeTrustedAdvisorChecks']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeTrustedAdvisorChecks']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSSupport20130415DescribeTrustedAdvisorChecksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeTrustedAdvisorChecks']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeTrustedAdvisorChecks']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeTrustedAdvisorChecks']['post']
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
              (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeTrustedAdvisorChecks']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeTrustedAdvisorChecks']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSSupport_20130415.DescribeTrustedAdvisorChecks'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSSupport20130415RefreshTrustedAdvisorCheckKey() {
  return [
    '#X-Amz-Target=AWSSupport_20130415.RefreshTrustedAdvisorCheck',
    '/#X-Amz-Target=AWSSupport_20130415.RefreshTrustedAdvisorCheck',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSSupport20130415RefreshTrustedAdvisorCheck<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSSupport_20130415.RefreshTrustedAdvisorCheck']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSSupport_20130415.RefreshTrustedAdvisorCheck']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSSupport_20130415.RefreshTrustedAdvisorCheck']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSSupport_20130415.RefreshTrustedAdvisorCheck']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSSupport20130415RefreshTrustedAdvisorCheckKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSSupport_20130415.RefreshTrustedAdvisorCheck']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSSupport_20130415.RefreshTrustedAdvisorCheck']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSSupport_20130415.RefreshTrustedAdvisorCheck']['post']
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
              (typeof client)['#X-Amz-Target=AWSSupport_20130415.RefreshTrustedAdvisorCheck']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSSupport_20130415.RefreshTrustedAdvisorCheck']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSSupport_20130415.RefreshTrustedAdvisorCheck'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSSupport20130415ResolveCaseKey() {
  return [
    '#X-Amz-Target=AWSSupport_20130415.ResolveCase',
    '/#X-Amz-Target=AWSSupport_20130415.ResolveCase',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSSupport20130415ResolveCase<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSSupport_20130415.ResolveCase']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSSupport_20130415.ResolveCase']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSSupport_20130415.ResolveCase']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSSupport_20130415.ResolveCase']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSSupport20130415ResolveCaseKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSSupport_20130415.ResolveCase']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSSupport_20130415.ResolveCase']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSSupport_20130415.ResolveCase']['post']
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
              (typeof client)['#X-Amz-Target=AWSSupport_20130415.ResolveCase']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSSupport_20130415.ResolveCase']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSSupport_20130415.ResolveCase'].post(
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
