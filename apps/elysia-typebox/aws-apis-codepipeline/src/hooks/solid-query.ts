import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getXAmzTargetCodePipeline20150709AcknowledgeJobKey() {
  return ['#X-Amz-Target=CodePipeline_20150709.AcknowledgeJob'] as const
}

export function getXAmzTargetCodePipeline20150709AcknowledgeThirdPartyJobKey() {
  return ['#X-Amz-Target=CodePipeline_20150709.AcknowledgeThirdPartyJob'] as const
}

export function getXAmzTargetCodePipeline20150709CreateCustomActionTypeKey() {
  return ['#X-Amz-Target=CodePipeline_20150709.CreateCustomActionType'] as const
}

export function getXAmzTargetCodePipeline20150709CreatePipelineKey() {
  return ['#X-Amz-Target=CodePipeline_20150709.CreatePipeline'] as const
}

export function getXAmzTargetCodePipeline20150709DeleteCustomActionTypeKey() {
  return ['#X-Amz-Target=CodePipeline_20150709.DeleteCustomActionType'] as const
}

export function getXAmzTargetCodePipeline20150709DeletePipelineKey() {
  return ['#X-Amz-Target=CodePipeline_20150709.DeletePipeline'] as const
}

export function getXAmzTargetCodePipeline20150709DeleteWebhookKey() {
  return ['#X-Amz-Target=CodePipeline_20150709.DeleteWebhook'] as const
}

export function getXAmzTargetCodePipeline20150709DeregisterWebhookWithThirdPartyKey() {
  return ['#X-Amz-Target=CodePipeline_20150709.DeregisterWebhookWithThirdParty'] as const
}

export function getXAmzTargetCodePipeline20150709DisableStageTransitionKey() {
  return ['#X-Amz-Target=CodePipeline_20150709.DisableStageTransition'] as const
}

export function getXAmzTargetCodePipeline20150709EnableStageTransitionKey() {
  return ['#X-Amz-Target=CodePipeline_20150709.EnableStageTransition'] as const
}

export function getXAmzTargetCodePipeline20150709GetActionTypeKey() {
  return ['#X-Amz-Target=CodePipeline_20150709.GetActionType'] as const
}

export function getXAmzTargetCodePipeline20150709GetJobDetailsKey() {
  return ['#X-Amz-Target=CodePipeline_20150709.GetJobDetails'] as const
}

export function getXAmzTargetCodePipeline20150709GetPipelineKey() {
  return ['#X-Amz-Target=CodePipeline_20150709.GetPipeline'] as const
}

export function getXAmzTargetCodePipeline20150709GetPipelineExecutionKey() {
  return ['#X-Amz-Target=CodePipeline_20150709.GetPipelineExecution'] as const
}

export function getXAmzTargetCodePipeline20150709GetPipelineStateKey() {
  return ['#X-Amz-Target=CodePipeline_20150709.GetPipelineState'] as const
}

export function getXAmzTargetCodePipeline20150709GetThirdPartyJobDetailsKey() {
  return ['#X-Amz-Target=CodePipeline_20150709.GetThirdPartyJobDetails'] as const
}

export function getXAmzTargetCodePipeline20150709ListActionExecutionsKey() {
  return ['#X-Amz-Target=CodePipeline_20150709.ListActionExecutions'] as const
}

export function getXAmzTargetCodePipeline20150709ListActionTypesKey() {
  return ['#X-Amz-Target=CodePipeline_20150709.ListActionTypes'] as const
}

export function getXAmzTargetCodePipeline20150709ListPipelineExecutionsKey() {
  return ['#X-Amz-Target=CodePipeline_20150709.ListPipelineExecutions'] as const
}

export function getXAmzTargetCodePipeline20150709ListPipelinesKey() {
  return ['#X-Amz-Target=CodePipeline_20150709.ListPipelines'] as const
}

export function getXAmzTargetCodePipeline20150709ListTagsForResourceKey() {
  return ['#X-Amz-Target=CodePipeline_20150709.ListTagsForResource'] as const
}

export function getXAmzTargetCodePipeline20150709ListWebhooksKey() {
  return ['#X-Amz-Target=CodePipeline_20150709.ListWebhooks'] as const
}

export function getXAmzTargetCodePipeline20150709PollForJobsKey() {
  return ['#X-Amz-Target=CodePipeline_20150709.PollForJobs'] as const
}

export function getXAmzTargetCodePipeline20150709PollForThirdPartyJobsKey() {
  return ['#X-Amz-Target=CodePipeline_20150709.PollForThirdPartyJobs'] as const
}

export function getXAmzTargetCodePipeline20150709PutActionRevisionKey() {
  return ['#X-Amz-Target=CodePipeline_20150709.PutActionRevision'] as const
}

export function getXAmzTargetCodePipeline20150709PutApprovalResultKey() {
  return ['#X-Amz-Target=CodePipeline_20150709.PutApprovalResult'] as const
}

export function getXAmzTargetCodePipeline20150709PutJobFailureResultKey() {
  return ['#X-Amz-Target=CodePipeline_20150709.PutJobFailureResult'] as const
}

export function getXAmzTargetCodePipeline20150709PutJobSuccessResultKey() {
  return ['#X-Amz-Target=CodePipeline_20150709.PutJobSuccessResult'] as const
}

export function getXAmzTargetCodePipeline20150709PutThirdPartyJobFailureResultKey() {
  return ['#X-Amz-Target=CodePipeline_20150709.PutThirdPartyJobFailureResult'] as const
}

export function getXAmzTargetCodePipeline20150709PutThirdPartyJobSuccessResultKey() {
  return ['#X-Amz-Target=CodePipeline_20150709.PutThirdPartyJobSuccessResult'] as const
}

export function getXAmzTargetCodePipeline20150709PutWebhookKey() {
  return ['#X-Amz-Target=CodePipeline_20150709.PutWebhook'] as const
}

export function getXAmzTargetCodePipeline20150709RegisterWebhookWithThirdPartyKey() {
  return ['#X-Amz-Target=CodePipeline_20150709.RegisterWebhookWithThirdParty'] as const
}

export function getXAmzTargetCodePipeline20150709RetryStageExecutionKey() {
  return ['#X-Amz-Target=CodePipeline_20150709.RetryStageExecution'] as const
}

export function getXAmzTargetCodePipeline20150709StartPipelineExecutionKey() {
  return ['#X-Amz-Target=CodePipeline_20150709.StartPipelineExecution'] as const
}

export function getXAmzTargetCodePipeline20150709StopPipelineExecutionKey() {
  return ['#X-Amz-Target=CodePipeline_20150709.StopPipelineExecution'] as const
}

export function getXAmzTargetCodePipeline20150709TagResourceKey() {
  return ['#X-Amz-Target=CodePipeline_20150709.TagResource'] as const
}

export function getXAmzTargetCodePipeline20150709UntagResourceKey() {
  return ['#X-Amz-Target=CodePipeline_20150709.UntagResource'] as const
}

export function getXAmzTargetCodePipeline20150709UpdateActionTypeKey() {
  return ['#X-Amz-Target=CodePipeline_20150709.UpdateActionType'] as const
}

export function getXAmzTargetCodePipeline20150709UpdatePipelineKey() {
  return ['#X-Amz-Target=CodePipeline_20150709.UpdatePipeline'] as const
}

export function getPostXAmzTargetCodePipeline20150709AcknowledgeJobMutationKey() {
  return [
    '#X-Amz-Target=CodePipeline_20150709.AcknowledgeJob',
    '/#X-Amz-Target=CodePipeline_20150709.AcknowledgeJob',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodePipeline20150709AcknowledgeJobMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodePipeline_20150709.AcknowledgeJob']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=CodePipeline_20150709.AcknowledgeJob']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodePipeline_20150709.AcknowledgeJob']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodePipeline_20150709.AcknowledgeJob']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCodePipeline20150709AcknowledgeJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=CodePipeline_20150709.AcknowledgeJob'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodePipeline20150709AcknowledgeJob<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodePipeline_20150709.AcknowledgeJob']['post']>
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
                (typeof client)['#X-Amz-Target=CodePipeline_20150709.AcknowledgeJob']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodePipeline_20150709.AcknowledgeJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodePipeline_20150709.AcknowledgeJob']['post']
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
    const mutationDefaults = getPostXAmzTargetCodePipeline20150709AcknowledgeJobMutationOptions<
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

export function getPostXAmzTargetCodePipeline20150709AcknowledgeThirdPartyJobMutationKey() {
  return [
    '#X-Amz-Target=CodePipeline_20150709.AcknowledgeThirdPartyJob',
    '/#X-Amz-Target=CodePipeline_20150709.AcknowledgeThirdPartyJob',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodePipeline20150709AcknowledgeThirdPartyJobMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodePipeline_20150709.AcknowledgeThirdPartyJob']['post']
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
          (typeof client)['#X-Amz-Target=CodePipeline_20150709.AcknowledgeThirdPartyJob']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodePipeline_20150709.AcknowledgeThirdPartyJob']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodePipeline_20150709.AcknowledgeThirdPartyJob']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCodePipeline20150709AcknowledgeThirdPartyJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=CodePipeline_20150709.AcknowledgeThirdPartyJob'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodePipeline20150709AcknowledgeThirdPartyJob<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodePipeline_20150709.AcknowledgeThirdPartyJob']['post']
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
                (typeof client)['#X-Amz-Target=CodePipeline_20150709.AcknowledgeThirdPartyJob']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodePipeline_20150709.AcknowledgeThirdPartyJob']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodePipeline_20150709.AcknowledgeThirdPartyJob']['post']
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
      getPostXAmzTargetCodePipeline20150709AcknowledgeThirdPartyJobMutationOptions<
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

export function getPostXAmzTargetCodePipeline20150709CreateCustomActionTypeMutationKey() {
  return [
    '#X-Amz-Target=CodePipeline_20150709.CreateCustomActionType',
    '/#X-Amz-Target=CodePipeline_20150709.CreateCustomActionType',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodePipeline20150709CreateCustomActionTypeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodePipeline_20150709.CreateCustomActionType']['post']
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
          (typeof client)['#X-Amz-Target=CodePipeline_20150709.CreateCustomActionType']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodePipeline_20150709.CreateCustomActionType']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodePipeline_20150709.CreateCustomActionType']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCodePipeline20150709CreateCustomActionTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=CodePipeline_20150709.CreateCustomActionType'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodePipeline20150709CreateCustomActionType<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodePipeline_20150709.CreateCustomActionType']['post']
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
                (typeof client)['#X-Amz-Target=CodePipeline_20150709.CreateCustomActionType']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodePipeline_20150709.CreateCustomActionType']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodePipeline_20150709.CreateCustomActionType']['post']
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
      getPostXAmzTargetCodePipeline20150709CreateCustomActionTypeMutationOptions<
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

export function getPostXAmzTargetCodePipeline20150709CreatePipelineMutationKey() {
  return [
    '#X-Amz-Target=CodePipeline_20150709.CreatePipeline',
    '/#X-Amz-Target=CodePipeline_20150709.CreatePipeline',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodePipeline20150709CreatePipelineMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodePipeline_20150709.CreatePipeline']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=CodePipeline_20150709.CreatePipeline']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodePipeline_20150709.CreatePipeline']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodePipeline_20150709.CreatePipeline']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCodePipeline20150709CreatePipelineMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=CodePipeline_20150709.CreatePipeline'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodePipeline20150709CreatePipeline<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodePipeline_20150709.CreatePipeline']['post']>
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
                (typeof client)['#X-Amz-Target=CodePipeline_20150709.CreatePipeline']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodePipeline_20150709.CreatePipeline']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodePipeline_20150709.CreatePipeline']['post']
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
    const mutationDefaults = getPostXAmzTargetCodePipeline20150709CreatePipelineMutationOptions<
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

export function getPostXAmzTargetCodePipeline20150709DeleteCustomActionTypeMutationKey() {
  return [
    '#X-Amz-Target=CodePipeline_20150709.DeleteCustomActionType',
    '/#X-Amz-Target=CodePipeline_20150709.DeleteCustomActionType',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodePipeline20150709DeleteCustomActionTypeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodePipeline_20150709.DeleteCustomActionType']['post']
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
          (typeof client)['#X-Amz-Target=CodePipeline_20150709.DeleteCustomActionType']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodePipeline_20150709.DeleteCustomActionType']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodePipeline_20150709.DeleteCustomActionType']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCodePipeline20150709DeleteCustomActionTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=CodePipeline_20150709.DeleteCustomActionType'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodePipeline20150709DeleteCustomActionType<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodePipeline_20150709.DeleteCustomActionType']['post']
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
                (typeof client)['#X-Amz-Target=CodePipeline_20150709.DeleteCustomActionType']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodePipeline_20150709.DeleteCustomActionType']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodePipeline_20150709.DeleteCustomActionType']['post']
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
      getPostXAmzTargetCodePipeline20150709DeleteCustomActionTypeMutationOptions<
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

export function getPostXAmzTargetCodePipeline20150709DeletePipelineMutationKey() {
  return [
    '#X-Amz-Target=CodePipeline_20150709.DeletePipeline',
    '/#X-Amz-Target=CodePipeline_20150709.DeletePipeline',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodePipeline20150709DeletePipelineMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodePipeline_20150709.DeletePipeline']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=CodePipeline_20150709.DeletePipeline']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodePipeline_20150709.DeletePipeline']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodePipeline_20150709.DeletePipeline']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCodePipeline20150709DeletePipelineMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=CodePipeline_20150709.DeletePipeline'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodePipeline20150709DeletePipeline<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodePipeline_20150709.DeletePipeline']['post']>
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
                (typeof client)['#X-Amz-Target=CodePipeline_20150709.DeletePipeline']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodePipeline_20150709.DeletePipeline']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodePipeline_20150709.DeletePipeline']['post']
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
    const mutationDefaults = getPostXAmzTargetCodePipeline20150709DeletePipelineMutationOptions<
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

export function getPostXAmzTargetCodePipeline20150709DeleteWebhookMutationKey() {
  return [
    '#X-Amz-Target=CodePipeline_20150709.DeleteWebhook',
    '/#X-Amz-Target=CodePipeline_20150709.DeleteWebhook',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodePipeline20150709DeleteWebhookMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodePipeline_20150709.DeleteWebhook']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=CodePipeline_20150709.DeleteWebhook']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodePipeline_20150709.DeleteWebhook']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodePipeline_20150709.DeleteWebhook']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCodePipeline20150709DeleteWebhookMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=CodePipeline_20150709.DeleteWebhook'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodePipeline20150709DeleteWebhook<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodePipeline_20150709.DeleteWebhook']['post']>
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
                (typeof client)['#X-Amz-Target=CodePipeline_20150709.DeleteWebhook']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodePipeline_20150709.DeleteWebhook']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodePipeline_20150709.DeleteWebhook']['post']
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
    const mutationDefaults = getPostXAmzTargetCodePipeline20150709DeleteWebhookMutationOptions<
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

export function getPostXAmzTargetCodePipeline20150709DeregisterWebhookWithThirdPartyMutationKey() {
  return [
    '#X-Amz-Target=CodePipeline_20150709.DeregisterWebhookWithThirdParty',
    '/#X-Amz-Target=CodePipeline_20150709.DeregisterWebhookWithThirdParty',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodePipeline20150709DeregisterWebhookWithThirdPartyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodePipeline_20150709.DeregisterWebhookWithThirdParty']['post']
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
          (typeof client)['#X-Amz-Target=CodePipeline_20150709.DeregisterWebhookWithThirdParty']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodePipeline_20150709.DeregisterWebhookWithThirdParty']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodePipeline_20150709.DeregisterWebhookWithThirdParty']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCodePipeline20150709DeregisterWebhookWithThirdPartyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=CodePipeline_20150709.DeregisterWebhookWithThirdParty'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodePipeline20150709DeregisterWebhookWithThirdParty<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodePipeline_20150709.DeregisterWebhookWithThirdParty']['post']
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
                (typeof client)['#X-Amz-Target=CodePipeline_20150709.DeregisterWebhookWithThirdParty']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodePipeline_20150709.DeregisterWebhookWithThirdParty']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodePipeline_20150709.DeregisterWebhookWithThirdParty']['post']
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
      getPostXAmzTargetCodePipeline20150709DeregisterWebhookWithThirdPartyMutationOptions<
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

export function getPostXAmzTargetCodePipeline20150709DisableStageTransitionMutationKey() {
  return [
    '#X-Amz-Target=CodePipeline_20150709.DisableStageTransition',
    '/#X-Amz-Target=CodePipeline_20150709.DisableStageTransition',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodePipeline20150709DisableStageTransitionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodePipeline_20150709.DisableStageTransition']['post']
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
          (typeof client)['#X-Amz-Target=CodePipeline_20150709.DisableStageTransition']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodePipeline_20150709.DisableStageTransition']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodePipeline_20150709.DisableStageTransition']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCodePipeline20150709DisableStageTransitionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=CodePipeline_20150709.DisableStageTransition'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodePipeline20150709DisableStageTransition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodePipeline_20150709.DisableStageTransition']['post']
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
                (typeof client)['#X-Amz-Target=CodePipeline_20150709.DisableStageTransition']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodePipeline_20150709.DisableStageTransition']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodePipeline_20150709.DisableStageTransition']['post']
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
      getPostXAmzTargetCodePipeline20150709DisableStageTransitionMutationOptions<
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

export function getPostXAmzTargetCodePipeline20150709EnableStageTransitionMutationKey() {
  return [
    '#X-Amz-Target=CodePipeline_20150709.EnableStageTransition',
    '/#X-Amz-Target=CodePipeline_20150709.EnableStageTransition',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodePipeline20150709EnableStageTransitionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodePipeline_20150709.EnableStageTransition']['post']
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
          (typeof client)['#X-Amz-Target=CodePipeline_20150709.EnableStageTransition']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodePipeline_20150709.EnableStageTransition']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodePipeline_20150709.EnableStageTransition']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCodePipeline20150709EnableStageTransitionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=CodePipeline_20150709.EnableStageTransition'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodePipeline20150709EnableStageTransition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodePipeline_20150709.EnableStageTransition']['post']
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
                (typeof client)['#X-Amz-Target=CodePipeline_20150709.EnableStageTransition']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodePipeline_20150709.EnableStageTransition']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodePipeline_20150709.EnableStageTransition']['post']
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
      getPostXAmzTargetCodePipeline20150709EnableStageTransitionMutationOptions<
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

export function getPostXAmzTargetCodePipeline20150709GetActionTypeMutationKey() {
  return [
    '#X-Amz-Target=CodePipeline_20150709.GetActionType',
    '/#X-Amz-Target=CodePipeline_20150709.GetActionType',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodePipeline20150709GetActionTypeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodePipeline_20150709.GetActionType']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=CodePipeline_20150709.GetActionType']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodePipeline_20150709.GetActionType']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodePipeline_20150709.GetActionType']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCodePipeline20150709GetActionTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=CodePipeline_20150709.GetActionType'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodePipeline20150709GetActionType<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodePipeline_20150709.GetActionType']['post']>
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
                (typeof client)['#X-Amz-Target=CodePipeline_20150709.GetActionType']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodePipeline_20150709.GetActionType']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodePipeline_20150709.GetActionType']['post']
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
    const mutationDefaults = getPostXAmzTargetCodePipeline20150709GetActionTypeMutationOptions<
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

export function getPostXAmzTargetCodePipeline20150709GetJobDetailsMutationKey() {
  return [
    '#X-Amz-Target=CodePipeline_20150709.GetJobDetails',
    '/#X-Amz-Target=CodePipeline_20150709.GetJobDetails',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodePipeline20150709GetJobDetailsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodePipeline_20150709.GetJobDetails']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=CodePipeline_20150709.GetJobDetails']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodePipeline_20150709.GetJobDetails']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodePipeline_20150709.GetJobDetails']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCodePipeline20150709GetJobDetailsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=CodePipeline_20150709.GetJobDetails'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodePipeline20150709GetJobDetails<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodePipeline_20150709.GetJobDetails']['post']>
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
                (typeof client)['#X-Amz-Target=CodePipeline_20150709.GetJobDetails']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodePipeline_20150709.GetJobDetails']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodePipeline_20150709.GetJobDetails']['post']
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
    const mutationDefaults = getPostXAmzTargetCodePipeline20150709GetJobDetailsMutationOptions<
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

export function getPostXAmzTargetCodePipeline20150709GetPipelineMutationKey() {
  return [
    '#X-Amz-Target=CodePipeline_20150709.GetPipeline',
    '/#X-Amz-Target=CodePipeline_20150709.GetPipeline',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodePipeline20150709GetPipelineMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodePipeline_20150709.GetPipeline']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=CodePipeline_20150709.GetPipeline']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodePipeline_20150709.GetPipeline']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodePipeline_20150709.GetPipeline']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCodePipeline20150709GetPipelineMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=CodePipeline_20150709.GetPipeline'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodePipeline20150709GetPipeline<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodePipeline_20150709.GetPipeline']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=CodePipeline_20150709.GetPipeline']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodePipeline_20150709.GetPipeline']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodePipeline_20150709.GetPipeline']['post']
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
    const mutationDefaults = getPostXAmzTargetCodePipeline20150709GetPipelineMutationOptions<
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

export function getPostXAmzTargetCodePipeline20150709GetPipelineExecutionMutationKey() {
  return [
    '#X-Amz-Target=CodePipeline_20150709.GetPipelineExecution',
    '/#X-Amz-Target=CodePipeline_20150709.GetPipelineExecution',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodePipeline20150709GetPipelineExecutionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodePipeline_20150709.GetPipelineExecution']['post']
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
          (typeof client)['#X-Amz-Target=CodePipeline_20150709.GetPipelineExecution']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodePipeline_20150709.GetPipelineExecution']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodePipeline_20150709.GetPipelineExecution']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCodePipeline20150709GetPipelineExecutionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=CodePipeline_20150709.GetPipelineExecution'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodePipeline20150709GetPipelineExecution<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodePipeline_20150709.GetPipelineExecution']['post']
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
                (typeof client)['#X-Amz-Target=CodePipeline_20150709.GetPipelineExecution']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodePipeline_20150709.GetPipelineExecution']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodePipeline_20150709.GetPipelineExecution']['post']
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
      getPostXAmzTargetCodePipeline20150709GetPipelineExecutionMutationOptions<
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

export function getPostXAmzTargetCodePipeline20150709GetPipelineStateMutationKey() {
  return [
    '#X-Amz-Target=CodePipeline_20150709.GetPipelineState',
    '/#X-Amz-Target=CodePipeline_20150709.GetPipelineState',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodePipeline20150709GetPipelineStateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodePipeline_20150709.GetPipelineState']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=CodePipeline_20150709.GetPipelineState']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodePipeline_20150709.GetPipelineState']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodePipeline_20150709.GetPipelineState']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCodePipeline20150709GetPipelineStateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=CodePipeline_20150709.GetPipelineState'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodePipeline20150709GetPipelineState<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodePipeline_20150709.GetPipelineState']['post']>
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
                (typeof client)['#X-Amz-Target=CodePipeline_20150709.GetPipelineState']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodePipeline_20150709.GetPipelineState']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodePipeline_20150709.GetPipelineState']['post']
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
    const mutationDefaults = getPostXAmzTargetCodePipeline20150709GetPipelineStateMutationOptions<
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

export function getPostXAmzTargetCodePipeline20150709GetThirdPartyJobDetailsMutationKey() {
  return [
    '#X-Amz-Target=CodePipeline_20150709.GetThirdPartyJobDetails',
    '/#X-Amz-Target=CodePipeline_20150709.GetThirdPartyJobDetails',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodePipeline20150709GetThirdPartyJobDetailsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodePipeline_20150709.GetThirdPartyJobDetails']['post']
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
          (typeof client)['#X-Amz-Target=CodePipeline_20150709.GetThirdPartyJobDetails']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodePipeline_20150709.GetThirdPartyJobDetails']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodePipeline_20150709.GetThirdPartyJobDetails']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCodePipeline20150709GetThirdPartyJobDetailsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=CodePipeline_20150709.GetThirdPartyJobDetails'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodePipeline20150709GetThirdPartyJobDetails<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodePipeline_20150709.GetThirdPartyJobDetails']['post']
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
                (typeof client)['#X-Amz-Target=CodePipeline_20150709.GetThirdPartyJobDetails']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodePipeline_20150709.GetThirdPartyJobDetails']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodePipeline_20150709.GetThirdPartyJobDetails']['post']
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
      getPostXAmzTargetCodePipeline20150709GetThirdPartyJobDetailsMutationOptions<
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

export function getPostXAmzTargetCodePipeline20150709ListActionExecutionsMutationKey() {
  return [
    '#X-Amz-Target=CodePipeline_20150709.ListActionExecutions',
    '/#X-Amz-Target=CodePipeline_20150709.ListActionExecutions',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodePipeline20150709ListActionExecutionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodePipeline_20150709.ListActionExecutions']['post']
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
          (typeof client)['#X-Amz-Target=CodePipeline_20150709.ListActionExecutions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodePipeline_20150709.ListActionExecutions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodePipeline_20150709.ListActionExecutions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCodePipeline20150709ListActionExecutionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=CodePipeline_20150709.ListActionExecutions'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodePipeline20150709ListActionExecutions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodePipeline_20150709.ListActionExecutions']['post']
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
                (typeof client)['#X-Amz-Target=CodePipeline_20150709.ListActionExecutions']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodePipeline_20150709.ListActionExecutions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodePipeline_20150709.ListActionExecutions']['post']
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
      getPostXAmzTargetCodePipeline20150709ListActionExecutionsMutationOptions<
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

export function getPostXAmzTargetCodePipeline20150709ListActionTypesMutationKey() {
  return [
    '#X-Amz-Target=CodePipeline_20150709.ListActionTypes',
    '/#X-Amz-Target=CodePipeline_20150709.ListActionTypes',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodePipeline20150709ListActionTypesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodePipeline_20150709.ListActionTypes']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=CodePipeline_20150709.ListActionTypes']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodePipeline_20150709.ListActionTypes']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodePipeline_20150709.ListActionTypes']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCodePipeline20150709ListActionTypesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=CodePipeline_20150709.ListActionTypes'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodePipeline20150709ListActionTypes<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodePipeline_20150709.ListActionTypes']['post']>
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
                (typeof client)['#X-Amz-Target=CodePipeline_20150709.ListActionTypes']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodePipeline_20150709.ListActionTypes']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodePipeline_20150709.ListActionTypes']['post']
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
    const mutationDefaults = getPostXAmzTargetCodePipeline20150709ListActionTypesMutationOptions<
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

export function getPostXAmzTargetCodePipeline20150709ListPipelineExecutionsMutationKey() {
  return [
    '#X-Amz-Target=CodePipeline_20150709.ListPipelineExecutions',
    '/#X-Amz-Target=CodePipeline_20150709.ListPipelineExecutions',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodePipeline20150709ListPipelineExecutionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodePipeline_20150709.ListPipelineExecutions']['post']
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
          (typeof client)['#X-Amz-Target=CodePipeline_20150709.ListPipelineExecutions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodePipeline_20150709.ListPipelineExecutions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodePipeline_20150709.ListPipelineExecutions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCodePipeline20150709ListPipelineExecutionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=CodePipeline_20150709.ListPipelineExecutions'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodePipeline20150709ListPipelineExecutions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodePipeline_20150709.ListPipelineExecutions']['post']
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
                (typeof client)['#X-Amz-Target=CodePipeline_20150709.ListPipelineExecutions']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodePipeline_20150709.ListPipelineExecutions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodePipeline_20150709.ListPipelineExecutions']['post']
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
      getPostXAmzTargetCodePipeline20150709ListPipelineExecutionsMutationOptions<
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

export function getPostXAmzTargetCodePipeline20150709ListPipelinesMutationKey() {
  return [
    '#X-Amz-Target=CodePipeline_20150709.ListPipelines',
    '/#X-Amz-Target=CodePipeline_20150709.ListPipelines',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodePipeline20150709ListPipelinesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodePipeline_20150709.ListPipelines']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=CodePipeline_20150709.ListPipelines']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodePipeline_20150709.ListPipelines']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodePipeline_20150709.ListPipelines']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCodePipeline20150709ListPipelinesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=CodePipeline_20150709.ListPipelines'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodePipeline20150709ListPipelines<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodePipeline_20150709.ListPipelines']['post']>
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
                (typeof client)['#X-Amz-Target=CodePipeline_20150709.ListPipelines']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodePipeline_20150709.ListPipelines']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodePipeline_20150709.ListPipelines']['post']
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
    const mutationDefaults = getPostXAmzTargetCodePipeline20150709ListPipelinesMutationOptions<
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

export function getPostXAmzTargetCodePipeline20150709ListTagsForResourceMutationKey() {
  return [
    '#X-Amz-Target=CodePipeline_20150709.ListTagsForResource',
    '/#X-Amz-Target=CodePipeline_20150709.ListTagsForResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodePipeline20150709ListTagsForResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodePipeline_20150709.ListTagsForResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=CodePipeline_20150709.ListTagsForResource']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodePipeline_20150709.ListTagsForResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodePipeline_20150709.ListTagsForResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCodePipeline20150709ListTagsForResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=CodePipeline_20150709.ListTagsForResource'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodePipeline20150709ListTagsForResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodePipeline_20150709.ListTagsForResource']['post']>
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
                (typeof client)['#X-Amz-Target=CodePipeline_20150709.ListTagsForResource']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodePipeline_20150709.ListTagsForResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodePipeline_20150709.ListTagsForResource']['post']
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
      getPostXAmzTargetCodePipeline20150709ListTagsForResourceMutationOptions<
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

export function getPostXAmzTargetCodePipeline20150709ListWebhooksMutationKey() {
  return [
    '#X-Amz-Target=CodePipeline_20150709.ListWebhooks',
    '/#X-Amz-Target=CodePipeline_20150709.ListWebhooks',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodePipeline20150709ListWebhooksMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodePipeline_20150709.ListWebhooks']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=CodePipeline_20150709.ListWebhooks']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodePipeline_20150709.ListWebhooks']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodePipeline_20150709.ListWebhooks']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCodePipeline20150709ListWebhooksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=CodePipeline_20150709.ListWebhooks'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodePipeline20150709ListWebhooks<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodePipeline_20150709.ListWebhooks']['post']>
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
                (typeof client)['#X-Amz-Target=CodePipeline_20150709.ListWebhooks']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodePipeline_20150709.ListWebhooks']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodePipeline_20150709.ListWebhooks']['post']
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
    const mutationDefaults = getPostXAmzTargetCodePipeline20150709ListWebhooksMutationOptions<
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

export function getPostXAmzTargetCodePipeline20150709PollForJobsMutationKey() {
  return [
    '#X-Amz-Target=CodePipeline_20150709.PollForJobs',
    '/#X-Amz-Target=CodePipeline_20150709.PollForJobs',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodePipeline20150709PollForJobsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodePipeline_20150709.PollForJobs']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=CodePipeline_20150709.PollForJobs']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodePipeline_20150709.PollForJobs']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodePipeline_20150709.PollForJobs']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCodePipeline20150709PollForJobsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=CodePipeline_20150709.PollForJobs'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodePipeline20150709PollForJobs<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodePipeline_20150709.PollForJobs']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=CodePipeline_20150709.PollForJobs']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodePipeline_20150709.PollForJobs']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodePipeline_20150709.PollForJobs']['post']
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
    const mutationDefaults = getPostXAmzTargetCodePipeline20150709PollForJobsMutationOptions<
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

export function getPostXAmzTargetCodePipeline20150709PollForThirdPartyJobsMutationKey() {
  return [
    '#X-Amz-Target=CodePipeline_20150709.PollForThirdPartyJobs',
    '/#X-Amz-Target=CodePipeline_20150709.PollForThirdPartyJobs',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodePipeline20150709PollForThirdPartyJobsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodePipeline_20150709.PollForThirdPartyJobs']['post']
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
          (typeof client)['#X-Amz-Target=CodePipeline_20150709.PollForThirdPartyJobs']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodePipeline_20150709.PollForThirdPartyJobs']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodePipeline_20150709.PollForThirdPartyJobs']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCodePipeline20150709PollForThirdPartyJobsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=CodePipeline_20150709.PollForThirdPartyJobs'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodePipeline20150709PollForThirdPartyJobs<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodePipeline_20150709.PollForThirdPartyJobs']['post']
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
                (typeof client)['#X-Amz-Target=CodePipeline_20150709.PollForThirdPartyJobs']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodePipeline_20150709.PollForThirdPartyJobs']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodePipeline_20150709.PollForThirdPartyJobs']['post']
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
      getPostXAmzTargetCodePipeline20150709PollForThirdPartyJobsMutationOptions<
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

export function getPostXAmzTargetCodePipeline20150709PutActionRevisionMutationKey() {
  return [
    '#X-Amz-Target=CodePipeline_20150709.PutActionRevision',
    '/#X-Amz-Target=CodePipeline_20150709.PutActionRevision',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodePipeline20150709PutActionRevisionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodePipeline_20150709.PutActionRevision']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=CodePipeline_20150709.PutActionRevision']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodePipeline_20150709.PutActionRevision']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodePipeline_20150709.PutActionRevision']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCodePipeline20150709PutActionRevisionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=CodePipeline_20150709.PutActionRevision'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodePipeline20150709PutActionRevision<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodePipeline_20150709.PutActionRevision']['post']>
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
                (typeof client)['#X-Amz-Target=CodePipeline_20150709.PutActionRevision']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodePipeline_20150709.PutActionRevision']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodePipeline_20150709.PutActionRevision']['post']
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
    const mutationDefaults = getPostXAmzTargetCodePipeline20150709PutActionRevisionMutationOptions<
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

export function getPostXAmzTargetCodePipeline20150709PutApprovalResultMutationKey() {
  return [
    '#X-Amz-Target=CodePipeline_20150709.PutApprovalResult',
    '/#X-Amz-Target=CodePipeline_20150709.PutApprovalResult',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodePipeline20150709PutApprovalResultMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodePipeline_20150709.PutApprovalResult']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=CodePipeline_20150709.PutApprovalResult']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodePipeline_20150709.PutApprovalResult']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodePipeline_20150709.PutApprovalResult']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCodePipeline20150709PutApprovalResultMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=CodePipeline_20150709.PutApprovalResult'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodePipeline20150709PutApprovalResult<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodePipeline_20150709.PutApprovalResult']['post']>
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
                (typeof client)['#X-Amz-Target=CodePipeline_20150709.PutApprovalResult']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodePipeline_20150709.PutApprovalResult']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodePipeline_20150709.PutApprovalResult']['post']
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
    const mutationDefaults = getPostXAmzTargetCodePipeline20150709PutApprovalResultMutationOptions<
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

export function getPostXAmzTargetCodePipeline20150709PutJobFailureResultMutationKey() {
  return [
    '#X-Amz-Target=CodePipeline_20150709.PutJobFailureResult',
    '/#X-Amz-Target=CodePipeline_20150709.PutJobFailureResult',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodePipeline20150709PutJobFailureResultMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodePipeline_20150709.PutJobFailureResult']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=CodePipeline_20150709.PutJobFailureResult']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodePipeline_20150709.PutJobFailureResult']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodePipeline_20150709.PutJobFailureResult']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCodePipeline20150709PutJobFailureResultMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=CodePipeline_20150709.PutJobFailureResult'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodePipeline20150709PutJobFailureResult<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodePipeline_20150709.PutJobFailureResult']['post']>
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
                (typeof client)['#X-Amz-Target=CodePipeline_20150709.PutJobFailureResult']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodePipeline_20150709.PutJobFailureResult']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodePipeline_20150709.PutJobFailureResult']['post']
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
      getPostXAmzTargetCodePipeline20150709PutJobFailureResultMutationOptions<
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

export function getPostXAmzTargetCodePipeline20150709PutJobSuccessResultMutationKey() {
  return [
    '#X-Amz-Target=CodePipeline_20150709.PutJobSuccessResult',
    '/#X-Amz-Target=CodePipeline_20150709.PutJobSuccessResult',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodePipeline20150709PutJobSuccessResultMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodePipeline_20150709.PutJobSuccessResult']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=CodePipeline_20150709.PutJobSuccessResult']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodePipeline_20150709.PutJobSuccessResult']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodePipeline_20150709.PutJobSuccessResult']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCodePipeline20150709PutJobSuccessResultMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=CodePipeline_20150709.PutJobSuccessResult'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodePipeline20150709PutJobSuccessResult<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodePipeline_20150709.PutJobSuccessResult']['post']>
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
                (typeof client)['#X-Amz-Target=CodePipeline_20150709.PutJobSuccessResult']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodePipeline_20150709.PutJobSuccessResult']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodePipeline_20150709.PutJobSuccessResult']['post']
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
      getPostXAmzTargetCodePipeline20150709PutJobSuccessResultMutationOptions<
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

export function getPostXAmzTargetCodePipeline20150709PutThirdPartyJobFailureResultMutationKey() {
  return [
    '#X-Amz-Target=CodePipeline_20150709.PutThirdPartyJobFailureResult',
    '/#X-Amz-Target=CodePipeline_20150709.PutThirdPartyJobFailureResult',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodePipeline20150709PutThirdPartyJobFailureResultMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodePipeline_20150709.PutThirdPartyJobFailureResult']['post']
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
          (typeof client)['#X-Amz-Target=CodePipeline_20150709.PutThirdPartyJobFailureResult']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodePipeline_20150709.PutThirdPartyJobFailureResult']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodePipeline_20150709.PutThirdPartyJobFailureResult']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCodePipeline20150709PutThirdPartyJobFailureResultMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=CodePipeline_20150709.PutThirdPartyJobFailureResult'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodePipeline20150709PutThirdPartyJobFailureResult<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodePipeline_20150709.PutThirdPartyJobFailureResult']['post']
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
                (typeof client)['#X-Amz-Target=CodePipeline_20150709.PutThirdPartyJobFailureResult']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodePipeline_20150709.PutThirdPartyJobFailureResult']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodePipeline_20150709.PutThirdPartyJobFailureResult']['post']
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
      getPostXAmzTargetCodePipeline20150709PutThirdPartyJobFailureResultMutationOptions<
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

export function getPostXAmzTargetCodePipeline20150709PutThirdPartyJobSuccessResultMutationKey() {
  return [
    '#X-Amz-Target=CodePipeline_20150709.PutThirdPartyJobSuccessResult',
    '/#X-Amz-Target=CodePipeline_20150709.PutThirdPartyJobSuccessResult',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodePipeline20150709PutThirdPartyJobSuccessResultMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodePipeline_20150709.PutThirdPartyJobSuccessResult']['post']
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
          (typeof client)['#X-Amz-Target=CodePipeline_20150709.PutThirdPartyJobSuccessResult']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodePipeline_20150709.PutThirdPartyJobSuccessResult']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodePipeline_20150709.PutThirdPartyJobSuccessResult']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCodePipeline20150709PutThirdPartyJobSuccessResultMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=CodePipeline_20150709.PutThirdPartyJobSuccessResult'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodePipeline20150709PutThirdPartyJobSuccessResult<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodePipeline_20150709.PutThirdPartyJobSuccessResult']['post']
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
                (typeof client)['#X-Amz-Target=CodePipeline_20150709.PutThirdPartyJobSuccessResult']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodePipeline_20150709.PutThirdPartyJobSuccessResult']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodePipeline_20150709.PutThirdPartyJobSuccessResult']['post']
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
      getPostXAmzTargetCodePipeline20150709PutThirdPartyJobSuccessResultMutationOptions<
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

export function getPostXAmzTargetCodePipeline20150709PutWebhookMutationKey() {
  return [
    '#X-Amz-Target=CodePipeline_20150709.PutWebhook',
    '/#X-Amz-Target=CodePipeline_20150709.PutWebhook',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodePipeline20150709PutWebhookMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodePipeline_20150709.PutWebhook']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=CodePipeline_20150709.PutWebhook']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=CodePipeline_20150709.PutWebhook']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodePipeline_20150709.PutWebhook']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCodePipeline20150709PutWebhookMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=CodePipeline_20150709.PutWebhook'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodePipeline20150709PutWebhook<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodePipeline_20150709.PutWebhook']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=CodePipeline_20150709.PutWebhook']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodePipeline_20150709.PutWebhook']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodePipeline_20150709.PutWebhook']['post']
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
    const mutationDefaults = getPostXAmzTargetCodePipeline20150709PutWebhookMutationOptions<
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

export function getPostXAmzTargetCodePipeline20150709RegisterWebhookWithThirdPartyMutationKey() {
  return [
    '#X-Amz-Target=CodePipeline_20150709.RegisterWebhookWithThirdParty',
    '/#X-Amz-Target=CodePipeline_20150709.RegisterWebhookWithThirdParty',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodePipeline20150709RegisterWebhookWithThirdPartyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodePipeline_20150709.RegisterWebhookWithThirdParty']['post']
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
          (typeof client)['#X-Amz-Target=CodePipeline_20150709.RegisterWebhookWithThirdParty']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodePipeline_20150709.RegisterWebhookWithThirdParty']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodePipeline_20150709.RegisterWebhookWithThirdParty']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCodePipeline20150709RegisterWebhookWithThirdPartyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=CodePipeline_20150709.RegisterWebhookWithThirdParty'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodePipeline20150709RegisterWebhookWithThirdParty<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodePipeline_20150709.RegisterWebhookWithThirdParty']['post']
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
                (typeof client)['#X-Amz-Target=CodePipeline_20150709.RegisterWebhookWithThirdParty']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodePipeline_20150709.RegisterWebhookWithThirdParty']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodePipeline_20150709.RegisterWebhookWithThirdParty']['post']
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
      getPostXAmzTargetCodePipeline20150709RegisterWebhookWithThirdPartyMutationOptions<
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

export function getPostXAmzTargetCodePipeline20150709RetryStageExecutionMutationKey() {
  return [
    '#X-Amz-Target=CodePipeline_20150709.RetryStageExecution',
    '/#X-Amz-Target=CodePipeline_20150709.RetryStageExecution',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodePipeline20150709RetryStageExecutionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodePipeline_20150709.RetryStageExecution']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=CodePipeline_20150709.RetryStageExecution']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodePipeline_20150709.RetryStageExecution']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodePipeline_20150709.RetryStageExecution']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCodePipeline20150709RetryStageExecutionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=CodePipeline_20150709.RetryStageExecution'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodePipeline20150709RetryStageExecution<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodePipeline_20150709.RetryStageExecution']['post']>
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
                (typeof client)['#X-Amz-Target=CodePipeline_20150709.RetryStageExecution']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodePipeline_20150709.RetryStageExecution']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodePipeline_20150709.RetryStageExecution']['post']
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
      getPostXAmzTargetCodePipeline20150709RetryStageExecutionMutationOptions<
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

export function getPostXAmzTargetCodePipeline20150709StartPipelineExecutionMutationKey() {
  return [
    '#X-Amz-Target=CodePipeline_20150709.StartPipelineExecution',
    '/#X-Amz-Target=CodePipeline_20150709.StartPipelineExecution',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodePipeline20150709StartPipelineExecutionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodePipeline_20150709.StartPipelineExecution']['post']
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
          (typeof client)['#X-Amz-Target=CodePipeline_20150709.StartPipelineExecution']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodePipeline_20150709.StartPipelineExecution']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodePipeline_20150709.StartPipelineExecution']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCodePipeline20150709StartPipelineExecutionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=CodePipeline_20150709.StartPipelineExecution'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodePipeline20150709StartPipelineExecution<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodePipeline_20150709.StartPipelineExecution']['post']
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
                (typeof client)['#X-Amz-Target=CodePipeline_20150709.StartPipelineExecution']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodePipeline_20150709.StartPipelineExecution']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodePipeline_20150709.StartPipelineExecution']['post']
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
      getPostXAmzTargetCodePipeline20150709StartPipelineExecutionMutationOptions<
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

export function getPostXAmzTargetCodePipeline20150709StopPipelineExecutionMutationKey() {
  return [
    '#X-Amz-Target=CodePipeline_20150709.StopPipelineExecution',
    '/#X-Amz-Target=CodePipeline_20150709.StopPipelineExecution',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodePipeline20150709StopPipelineExecutionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodePipeline_20150709.StopPipelineExecution']['post']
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
          (typeof client)['#X-Amz-Target=CodePipeline_20150709.StopPipelineExecution']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodePipeline_20150709.StopPipelineExecution']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodePipeline_20150709.StopPipelineExecution']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCodePipeline20150709StopPipelineExecutionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=CodePipeline_20150709.StopPipelineExecution'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodePipeline20150709StopPipelineExecution<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=CodePipeline_20150709.StopPipelineExecution']['post']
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
                (typeof client)['#X-Amz-Target=CodePipeline_20150709.StopPipelineExecution']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodePipeline_20150709.StopPipelineExecution']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodePipeline_20150709.StopPipelineExecution']['post']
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
      getPostXAmzTargetCodePipeline20150709StopPipelineExecutionMutationOptions<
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

export function getPostXAmzTargetCodePipeline20150709TagResourceMutationKey() {
  return [
    '#X-Amz-Target=CodePipeline_20150709.TagResource',
    '/#X-Amz-Target=CodePipeline_20150709.TagResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodePipeline20150709TagResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodePipeline_20150709.TagResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=CodePipeline_20150709.TagResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodePipeline_20150709.TagResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodePipeline_20150709.TagResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCodePipeline20150709TagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=CodePipeline_20150709.TagResource'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodePipeline20150709TagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodePipeline_20150709.TagResource']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=CodePipeline_20150709.TagResource']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodePipeline_20150709.TagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodePipeline_20150709.TagResource']['post']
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
    const mutationDefaults = getPostXAmzTargetCodePipeline20150709TagResourceMutationOptions<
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

export function getPostXAmzTargetCodePipeline20150709UntagResourceMutationKey() {
  return [
    '#X-Amz-Target=CodePipeline_20150709.UntagResource',
    '/#X-Amz-Target=CodePipeline_20150709.UntagResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodePipeline20150709UntagResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodePipeline_20150709.UntagResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=CodePipeline_20150709.UntagResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodePipeline_20150709.UntagResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodePipeline_20150709.UntagResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCodePipeline20150709UntagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=CodePipeline_20150709.UntagResource'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodePipeline20150709UntagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodePipeline_20150709.UntagResource']['post']>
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
                (typeof client)['#X-Amz-Target=CodePipeline_20150709.UntagResource']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodePipeline_20150709.UntagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodePipeline_20150709.UntagResource']['post']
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
    const mutationDefaults = getPostXAmzTargetCodePipeline20150709UntagResourceMutationOptions<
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

export function getPostXAmzTargetCodePipeline20150709UpdateActionTypeMutationKey() {
  return [
    '#X-Amz-Target=CodePipeline_20150709.UpdateActionType',
    '/#X-Amz-Target=CodePipeline_20150709.UpdateActionType',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodePipeline20150709UpdateActionTypeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodePipeline_20150709.UpdateActionType']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=CodePipeline_20150709.UpdateActionType']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodePipeline_20150709.UpdateActionType']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodePipeline_20150709.UpdateActionType']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCodePipeline20150709UpdateActionTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=CodePipeline_20150709.UpdateActionType'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodePipeline20150709UpdateActionType<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodePipeline_20150709.UpdateActionType']['post']>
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
                (typeof client)['#X-Amz-Target=CodePipeline_20150709.UpdateActionType']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodePipeline_20150709.UpdateActionType']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodePipeline_20150709.UpdateActionType']['post']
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
    const mutationDefaults = getPostXAmzTargetCodePipeline20150709UpdateActionTypeMutationOptions<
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

export function getPostXAmzTargetCodePipeline20150709UpdatePipelineMutationKey() {
  return [
    '#X-Amz-Target=CodePipeline_20150709.UpdatePipeline',
    '/#X-Amz-Target=CodePipeline_20150709.UpdatePipeline',
    'POST',
  ] as const
}

export function getPostXAmzTargetCodePipeline20150709UpdatePipelineMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodePipeline_20150709.UpdatePipeline']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=CodePipeline_20150709.UpdatePipeline']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=CodePipeline_20150709.UpdatePipeline']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=CodePipeline_20150709.UpdatePipeline']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetCodePipeline20150709UpdatePipelineMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=CodePipeline_20150709.UpdatePipeline'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetCodePipeline20150709UpdatePipeline<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=CodePipeline_20150709.UpdatePipeline']['post']>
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
                (typeof client)['#X-Amz-Target=CodePipeline_20150709.UpdatePipeline']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=CodePipeline_20150709.UpdatePipeline']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=CodePipeline_20150709.UpdatePipeline']['post']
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
    const mutationDefaults = getPostXAmzTargetCodePipeline20150709UpdatePipelineMutationOptions<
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
