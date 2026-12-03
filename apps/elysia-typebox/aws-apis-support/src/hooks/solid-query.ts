import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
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

export function getPostXAmzTargetAWSSupport20130415AddAttachmentsToSetMutationKey() {
  return [
    '#X-Amz-Target=AWSSupport_20130415.AddAttachmentsToSet',
    '/#X-Amz-Target=AWSSupport_20130415.AddAttachmentsToSet',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSSupport20130415AddAttachmentsToSetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSSupport_20130415.AddAttachmentsToSet']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSSupport_20130415.AddAttachmentsToSet']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSSupport_20130415.AddAttachmentsToSet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSSupport_20130415.AddAttachmentsToSet']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSSupport20130415AddAttachmentsToSetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSSupport_20130415.AddAttachmentsToSet'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSSupport20130415AddAttachmentsToSet<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSSupport_20130415.AddAttachmentsToSet']['post']>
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
                (typeof client)['#X-Amz-Target=AWSSupport_20130415.AddAttachmentsToSet']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSSupport_20130415.AddAttachmentsToSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSSupport_20130415.AddAttachmentsToSet']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSSupport20130415AddAttachmentsToSetMutationOptions<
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

export function getPostXAmzTargetAWSSupport20130415AddCommunicationToCaseMutationKey() {
  return [
    '#X-Amz-Target=AWSSupport_20130415.AddCommunicationToCase',
    '/#X-Amz-Target=AWSSupport_20130415.AddCommunicationToCase',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSSupport20130415AddCommunicationToCaseMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSSupport_20130415.AddCommunicationToCase']['post']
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
          (typeof client)['#X-Amz-Target=AWSSupport_20130415.AddCommunicationToCase']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSSupport_20130415.AddCommunicationToCase']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSSupport_20130415.AddCommunicationToCase']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSSupport20130415AddCommunicationToCaseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSSupport_20130415.AddCommunicationToCase'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSSupport20130415AddCommunicationToCase<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSSupport_20130415.AddCommunicationToCase']['post']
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
                (typeof client)['#X-Amz-Target=AWSSupport_20130415.AddCommunicationToCase']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSSupport_20130415.AddCommunicationToCase']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSSupport_20130415.AddCommunicationToCase']['post']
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
      getPostXAmzTargetAWSSupport20130415AddCommunicationToCaseMutationOptions<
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

export function getPostXAmzTargetAWSSupport20130415CreateCaseMutationKey() {
  return [
    '#X-Amz-Target=AWSSupport_20130415.CreateCase',
    '/#X-Amz-Target=AWSSupport_20130415.CreateCase',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSSupport20130415CreateCaseMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSSupport_20130415.CreateCase']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSSupport_20130415.CreateCase']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSSupport_20130415.CreateCase']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSSupport_20130415.CreateCase']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSSupport20130415CreateCaseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSSupport_20130415.CreateCase'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSSupport20130415CreateCase<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSSupport_20130415.CreateCase']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSSupport_20130415.CreateCase']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSSupport_20130415.CreateCase']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSSupport_20130415.CreateCase']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSSupport20130415CreateCaseMutationOptions<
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

export function getPostXAmzTargetAWSSupport20130415DescribeAttachmentMutationKey() {
  return [
    '#X-Amz-Target=AWSSupport_20130415.DescribeAttachment',
    '/#X-Amz-Target=AWSSupport_20130415.DescribeAttachment',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSSupport20130415DescribeAttachmentMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeAttachment']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeAttachment']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeAttachment']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeAttachment']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSSupport20130415DescribeAttachmentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSSupport_20130415.DescribeAttachment'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSSupport20130415DescribeAttachment<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeAttachment']['post']>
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
                (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeAttachment']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeAttachment']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeAttachment']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSSupport20130415DescribeAttachmentMutationOptions<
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

export function getPostXAmzTargetAWSSupport20130415DescribeCasesMutationKey() {
  return [
    '#X-Amz-Target=AWSSupport_20130415.DescribeCases',
    '/#X-Amz-Target=AWSSupport_20130415.DescribeCases',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSSupport20130415DescribeCasesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeCases']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeCases']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeCases']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeCases']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSSupport20130415DescribeCasesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSSupport_20130415.DescribeCases'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSSupport20130415DescribeCases<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeCases']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeCases']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeCases']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeCases']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSSupport20130415DescribeCasesMutationOptions<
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

export function getPostXAmzTargetAWSSupport20130415DescribeCommunicationsMutationKey() {
  return [
    '#X-Amz-Target=AWSSupport_20130415.DescribeCommunications',
    '/#X-Amz-Target=AWSSupport_20130415.DescribeCommunications',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSSupport20130415DescribeCommunicationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeCommunications']['post']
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
          (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeCommunications']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeCommunications']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeCommunications']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSSupport20130415DescribeCommunicationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSSupport_20130415.DescribeCommunications'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSSupport20130415DescribeCommunications<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeCommunications']['post']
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
                (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeCommunications']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeCommunications']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeCommunications']['post']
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
      getPostXAmzTargetAWSSupport20130415DescribeCommunicationsMutationOptions<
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

export function getPostXAmzTargetAWSSupport20130415DescribeServicesMutationKey() {
  return [
    '#X-Amz-Target=AWSSupport_20130415.DescribeServices',
    '/#X-Amz-Target=AWSSupport_20130415.DescribeServices',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSSupport20130415DescribeServicesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeServices']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeServices']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeServices']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeServices']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSSupport20130415DescribeServicesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSSupport_20130415.DescribeServices'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSSupport20130415DescribeServices<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeServices']['post']>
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
                (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeServices']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeServices']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeServices']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSSupport20130415DescribeServicesMutationOptions<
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

export function getPostXAmzTargetAWSSupport20130415DescribeSeverityLevelsMutationKey() {
  return [
    '#X-Amz-Target=AWSSupport_20130415.DescribeSeverityLevels',
    '/#X-Amz-Target=AWSSupport_20130415.DescribeSeverityLevels',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSSupport20130415DescribeSeverityLevelsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeSeverityLevels']['post']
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
          (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeSeverityLevels']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeSeverityLevels']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeSeverityLevels']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSSupport20130415DescribeSeverityLevelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSSupport_20130415.DescribeSeverityLevels'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSSupport20130415DescribeSeverityLevels<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeSeverityLevels']['post']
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
                (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeSeverityLevels']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeSeverityLevels']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeSeverityLevels']['post']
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
      getPostXAmzTargetAWSSupport20130415DescribeSeverityLevelsMutationOptions<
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

export function getPostXAmzTargetAWSSupport20130415DescribeTrustedAdvisorCheckRefreshStatusesMutationKey() {
  return [
    '#X-Amz-Target=AWSSupport_20130415.DescribeTrustedAdvisorCheckRefreshStatuses',
    '/#X-Amz-Target=AWSSupport_20130415.DescribeTrustedAdvisorCheckRefreshStatuses',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSSupport20130415DescribeTrustedAdvisorCheckRefreshStatusesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeTrustedAdvisorCheckRefreshStatuses']['post']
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
          (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeTrustedAdvisorCheckRefreshStatuses']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeTrustedAdvisorCheckRefreshStatuses']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeTrustedAdvisorCheckRefreshStatuses']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSSupport20130415DescribeTrustedAdvisorCheckRefreshStatusesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSSupport_20130415.DescribeTrustedAdvisorCheckRefreshStatuses'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSSupport20130415DescribeTrustedAdvisorCheckRefreshStatuses<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeTrustedAdvisorCheckRefreshStatuses']['post']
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
                (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeTrustedAdvisorCheckRefreshStatuses']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeTrustedAdvisorCheckRefreshStatuses']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeTrustedAdvisorCheckRefreshStatuses']['post']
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
      getPostXAmzTargetAWSSupport20130415DescribeTrustedAdvisorCheckRefreshStatusesMutationOptions<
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

export function getPostXAmzTargetAWSSupport20130415DescribeTrustedAdvisorCheckResultMutationKey() {
  return [
    '#X-Amz-Target=AWSSupport_20130415.DescribeTrustedAdvisorCheckResult',
    '/#X-Amz-Target=AWSSupport_20130415.DescribeTrustedAdvisorCheckResult',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSSupport20130415DescribeTrustedAdvisorCheckResultMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeTrustedAdvisorCheckResult']['post']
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
          (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeTrustedAdvisorCheckResult']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeTrustedAdvisorCheckResult']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeTrustedAdvisorCheckResult']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSSupport20130415DescribeTrustedAdvisorCheckResultMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSSupport_20130415.DescribeTrustedAdvisorCheckResult'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSSupport20130415DescribeTrustedAdvisorCheckResult<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeTrustedAdvisorCheckResult']['post']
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
                (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeTrustedAdvisorCheckResult']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeTrustedAdvisorCheckResult']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeTrustedAdvisorCheckResult']['post']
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
      getPostXAmzTargetAWSSupport20130415DescribeTrustedAdvisorCheckResultMutationOptions<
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

export function getPostXAmzTargetAWSSupport20130415DescribeTrustedAdvisorCheckSummariesMutationKey() {
  return [
    '#X-Amz-Target=AWSSupport_20130415.DescribeTrustedAdvisorCheckSummaries',
    '/#X-Amz-Target=AWSSupport_20130415.DescribeTrustedAdvisorCheckSummaries',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSSupport20130415DescribeTrustedAdvisorCheckSummariesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeTrustedAdvisorCheckSummaries']['post']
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
          (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeTrustedAdvisorCheckSummaries']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeTrustedAdvisorCheckSummaries']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeTrustedAdvisorCheckSummaries']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSSupport20130415DescribeTrustedAdvisorCheckSummariesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSSupport_20130415.DescribeTrustedAdvisorCheckSummaries'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSSupport20130415DescribeTrustedAdvisorCheckSummaries<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeTrustedAdvisorCheckSummaries']['post']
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
                (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeTrustedAdvisorCheckSummaries']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeTrustedAdvisorCheckSummaries']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeTrustedAdvisorCheckSummaries']['post']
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
      getPostXAmzTargetAWSSupport20130415DescribeTrustedAdvisorCheckSummariesMutationOptions<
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

export function getPostXAmzTargetAWSSupport20130415DescribeTrustedAdvisorChecksMutationKey() {
  return [
    '#X-Amz-Target=AWSSupport_20130415.DescribeTrustedAdvisorChecks',
    '/#X-Amz-Target=AWSSupport_20130415.DescribeTrustedAdvisorChecks',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSSupport20130415DescribeTrustedAdvisorChecksMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeTrustedAdvisorChecks']['post']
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
          (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeTrustedAdvisorChecks']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeTrustedAdvisorChecks']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeTrustedAdvisorChecks']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSSupport20130415DescribeTrustedAdvisorChecksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSSupport_20130415.DescribeTrustedAdvisorChecks'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSSupport20130415DescribeTrustedAdvisorChecks<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeTrustedAdvisorChecks']['post']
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
                (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeTrustedAdvisorChecks']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeTrustedAdvisorChecks']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSSupport_20130415.DescribeTrustedAdvisorChecks']['post']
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
      getPostXAmzTargetAWSSupport20130415DescribeTrustedAdvisorChecksMutationOptions<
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

export function getPostXAmzTargetAWSSupport20130415RefreshTrustedAdvisorCheckMutationKey() {
  return [
    '#X-Amz-Target=AWSSupport_20130415.RefreshTrustedAdvisorCheck',
    '/#X-Amz-Target=AWSSupport_20130415.RefreshTrustedAdvisorCheck',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSSupport20130415RefreshTrustedAdvisorCheckMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSSupport_20130415.RefreshTrustedAdvisorCheck']['post']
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
          (typeof client)['#X-Amz-Target=AWSSupport_20130415.RefreshTrustedAdvisorCheck']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSSupport_20130415.RefreshTrustedAdvisorCheck']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSSupport_20130415.RefreshTrustedAdvisorCheck']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSSupport20130415RefreshTrustedAdvisorCheckMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSSupport_20130415.RefreshTrustedAdvisorCheck'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSSupport20130415RefreshTrustedAdvisorCheck<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSSupport_20130415.RefreshTrustedAdvisorCheck']['post']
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
                (typeof client)['#X-Amz-Target=AWSSupport_20130415.RefreshTrustedAdvisorCheck']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSSupport_20130415.RefreshTrustedAdvisorCheck']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSSupport_20130415.RefreshTrustedAdvisorCheck']['post']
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
      getPostXAmzTargetAWSSupport20130415RefreshTrustedAdvisorCheckMutationOptions<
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

export function getPostXAmzTargetAWSSupport20130415ResolveCaseMutationKey() {
  return [
    '#X-Amz-Target=AWSSupport_20130415.ResolveCase',
    '/#X-Amz-Target=AWSSupport_20130415.ResolveCase',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSSupport20130415ResolveCaseMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSSupport_20130415.ResolveCase']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSSupport_20130415.ResolveCase']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSSupport_20130415.ResolveCase']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSSupport_20130415.ResolveCase']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSSupport20130415ResolveCaseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSSupport_20130415.ResolveCase'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSSupport20130415ResolveCase<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSSupport_20130415.ResolveCase']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSSupport_20130415.ResolveCase']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSSupport_20130415.ResolveCase']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSSupport_20130415.ResolveCase']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSSupport20130415ResolveCaseMutationOptions<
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
