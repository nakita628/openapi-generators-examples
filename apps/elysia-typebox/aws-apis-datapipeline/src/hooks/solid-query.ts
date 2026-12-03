import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getXAmzTargetDataPipelineActivatePipelineKey() {
  return ['#X-Amz-Target=DataPipeline.ActivatePipeline'] as const
}

export function getXAmzTargetDataPipelineAddTagsKey() {
  return ['#X-Amz-Target=DataPipeline.AddTags'] as const
}

export function getXAmzTargetDataPipelineCreatePipelineKey() {
  return ['#X-Amz-Target=DataPipeline.CreatePipeline'] as const
}

export function getXAmzTargetDataPipelineDeactivatePipelineKey() {
  return ['#X-Amz-Target=DataPipeline.DeactivatePipeline'] as const
}

export function getXAmzTargetDataPipelineDeletePipelineKey() {
  return ['#X-Amz-Target=DataPipeline.DeletePipeline'] as const
}

export function getXAmzTargetDataPipelineDescribeObjectsKey() {
  return ['#X-Amz-Target=DataPipeline.DescribeObjects'] as const
}

export function getXAmzTargetDataPipelineDescribePipelinesKey() {
  return ['#X-Amz-Target=DataPipeline.DescribePipelines'] as const
}

export function getXAmzTargetDataPipelineEvaluateExpressionKey() {
  return ['#X-Amz-Target=DataPipeline.EvaluateExpression'] as const
}

export function getXAmzTargetDataPipelineGetPipelineDefinitionKey() {
  return ['#X-Amz-Target=DataPipeline.GetPipelineDefinition'] as const
}

export function getXAmzTargetDataPipelineListPipelinesKey() {
  return ['#X-Amz-Target=DataPipeline.ListPipelines'] as const
}

export function getXAmzTargetDataPipelinePollForTaskKey() {
  return ['#X-Amz-Target=DataPipeline.PollForTask'] as const
}

export function getXAmzTargetDataPipelinePutPipelineDefinitionKey() {
  return ['#X-Amz-Target=DataPipeline.PutPipelineDefinition'] as const
}

export function getXAmzTargetDataPipelineQueryObjectsKey() {
  return ['#X-Amz-Target=DataPipeline.QueryObjects'] as const
}

export function getXAmzTargetDataPipelineRemoveTagsKey() {
  return ['#X-Amz-Target=DataPipeline.RemoveTags'] as const
}

export function getXAmzTargetDataPipelineReportTaskProgressKey() {
  return ['#X-Amz-Target=DataPipeline.ReportTaskProgress'] as const
}

export function getXAmzTargetDataPipelineReportTaskRunnerHeartbeatKey() {
  return ['#X-Amz-Target=DataPipeline.ReportTaskRunnerHeartbeat'] as const
}

export function getXAmzTargetDataPipelineSetStatusKey() {
  return ['#X-Amz-Target=DataPipeline.SetStatus'] as const
}

export function getXAmzTargetDataPipelineSetTaskStatusKey() {
  return ['#X-Amz-Target=DataPipeline.SetTaskStatus'] as const
}

export function getXAmzTargetDataPipelineValidatePipelineDefinitionKey() {
  return ['#X-Amz-Target=DataPipeline.ValidatePipelineDefinition'] as const
}

export function getPostXAmzTargetDataPipelineActivatePipelineMutationKey() {
  return [
    '#X-Amz-Target=DataPipeline.ActivatePipeline',
    '/#X-Amz-Target=DataPipeline.ActivatePipeline',
    'POST',
  ] as const
}

export function getPostXAmzTargetDataPipelineActivatePipelineMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DataPipeline.ActivatePipeline']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=DataPipeline.ActivatePipeline']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=DataPipeline.ActivatePipeline']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=DataPipeline.ActivatePipeline']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDataPipelineActivatePipelineMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=DataPipeline.ActivatePipeline'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDataPipelineActivatePipeline<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DataPipeline.ActivatePipeline']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=DataPipeline.ActivatePipeline']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DataPipeline.ActivatePipeline']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DataPipeline.ActivatePipeline']['post']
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
    const mutationDefaults = getPostXAmzTargetDataPipelineActivatePipelineMutationOptions<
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

export function getPostXAmzTargetDataPipelineAddTagsMutationKey() {
  return [
    '#X-Amz-Target=DataPipeline.AddTags',
    '/#X-Amz-Target=DataPipeline.AddTags',
    'POST',
  ] as const
}

export function getPostXAmzTargetDataPipelineAddTagsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=DataPipeline.AddTags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=DataPipeline.AddTags']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=DataPipeline.AddTags']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=DataPipeline.AddTags']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDataPipelineAddTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=DataPipeline.AddTags'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDataPipelineAddTags<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=DataPipeline.AddTags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=DataPipeline.AddTags']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=DataPipeline.AddTags']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=DataPipeline.AddTags']['post']>[1]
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
    const mutationDefaults = getPostXAmzTargetDataPipelineAddTagsMutationOptions<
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

export function getPostXAmzTargetDataPipelineCreatePipelineMutationKey() {
  return [
    '#X-Amz-Target=DataPipeline.CreatePipeline',
    '/#X-Amz-Target=DataPipeline.CreatePipeline',
    'POST',
  ] as const
}

export function getPostXAmzTargetDataPipelineCreatePipelineMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DataPipeline.CreatePipeline']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=DataPipeline.CreatePipeline']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=DataPipeline.CreatePipeline']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=DataPipeline.CreatePipeline']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDataPipelineCreatePipelineMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=DataPipeline.CreatePipeline'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDataPipelineCreatePipeline<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DataPipeline.CreatePipeline']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=DataPipeline.CreatePipeline']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DataPipeline.CreatePipeline']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DataPipeline.CreatePipeline']['post']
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
    const mutationDefaults = getPostXAmzTargetDataPipelineCreatePipelineMutationOptions<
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

export function getPostXAmzTargetDataPipelineDeactivatePipelineMutationKey() {
  return [
    '#X-Amz-Target=DataPipeline.DeactivatePipeline',
    '/#X-Amz-Target=DataPipeline.DeactivatePipeline',
    'POST',
  ] as const
}

export function getPostXAmzTargetDataPipelineDeactivatePipelineMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DataPipeline.DeactivatePipeline']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=DataPipeline.DeactivatePipeline']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=DataPipeline.DeactivatePipeline']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DataPipeline.DeactivatePipeline']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDataPipelineDeactivatePipelineMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=DataPipeline.DeactivatePipeline'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDataPipelineDeactivatePipeline<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DataPipeline.DeactivatePipeline']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=DataPipeline.DeactivatePipeline']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DataPipeline.DeactivatePipeline']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DataPipeline.DeactivatePipeline']['post']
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
    const mutationDefaults = getPostXAmzTargetDataPipelineDeactivatePipelineMutationOptions<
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

export function getPostXAmzTargetDataPipelineDeletePipelineMutationKey() {
  return [
    '#X-Amz-Target=DataPipeline.DeletePipeline',
    '/#X-Amz-Target=DataPipeline.DeletePipeline',
    'POST',
  ] as const
}

export function getPostXAmzTargetDataPipelineDeletePipelineMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DataPipeline.DeletePipeline']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=DataPipeline.DeletePipeline']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=DataPipeline.DeletePipeline']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=DataPipeline.DeletePipeline']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDataPipelineDeletePipelineMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=DataPipeline.DeletePipeline'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDataPipelineDeletePipeline<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DataPipeline.DeletePipeline']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=DataPipeline.DeletePipeline']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DataPipeline.DeletePipeline']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DataPipeline.DeletePipeline']['post']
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
    const mutationDefaults = getPostXAmzTargetDataPipelineDeletePipelineMutationOptions<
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

export function getPostXAmzTargetDataPipelineDescribeObjectsMutationKey() {
  return [
    '#X-Amz-Target=DataPipeline.DescribeObjects',
    '/#X-Amz-Target=DataPipeline.DescribeObjects',
    'POST',
  ] as const
}

export function getPostXAmzTargetDataPipelineDescribeObjectsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DataPipeline.DescribeObjects']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=DataPipeline.DescribeObjects']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=DataPipeline.DescribeObjects']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=DataPipeline.DescribeObjects']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDataPipelineDescribeObjectsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=DataPipeline.DescribeObjects'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDataPipelineDescribeObjects<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DataPipeline.DescribeObjects']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=DataPipeline.DescribeObjects']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DataPipeline.DescribeObjects']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DataPipeline.DescribeObjects']['post']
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
    const mutationDefaults = getPostXAmzTargetDataPipelineDescribeObjectsMutationOptions<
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

export function getPostXAmzTargetDataPipelineDescribePipelinesMutationKey() {
  return [
    '#X-Amz-Target=DataPipeline.DescribePipelines',
    '/#X-Amz-Target=DataPipeline.DescribePipelines',
    'POST',
  ] as const
}

export function getPostXAmzTargetDataPipelineDescribePipelinesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DataPipeline.DescribePipelines']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=DataPipeline.DescribePipelines']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=DataPipeline.DescribePipelines']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DataPipeline.DescribePipelines']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDataPipelineDescribePipelinesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=DataPipeline.DescribePipelines'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDataPipelineDescribePipelines<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DataPipeline.DescribePipelines']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=DataPipeline.DescribePipelines']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DataPipeline.DescribePipelines']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DataPipeline.DescribePipelines']['post']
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
    const mutationDefaults = getPostXAmzTargetDataPipelineDescribePipelinesMutationOptions<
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

export function getPostXAmzTargetDataPipelineEvaluateExpressionMutationKey() {
  return [
    '#X-Amz-Target=DataPipeline.EvaluateExpression',
    '/#X-Amz-Target=DataPipeline.EvaluateExpression',
    'POST',
  ] as const
}

export function getPostXAmzTargetDataPipelineEvaluateExpressionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DataPipeline.EvaluateExpression']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=DataPipeline.EvaluateExpression']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=DataPipeline.EvaluateExpression']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DataPipeline.EvaluateExpression']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDataPipelineEvaluateExpressionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=DataPipeline.EvaluateExpression'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDataPipelineEvaluateExpression<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DataPipeline.EvaluateExpression']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=DataPipeline.EvaluateExpression']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DataPipeline.EvaluateExpression']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DataPipeline.EvaluateExpression']['post']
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
    const mutationDefaults = getPostXAmzTargetDataPipelineEvaluateExpressionMutationOptions<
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

export function getPostXAmzTargetDataPipelineGetPipelineDefinitionMutationKey() {
  return [
    '#X-Amz-Target=DataPipeline.GetPipelineDefinition',
    '/#X-Amz-Target=DataPipeline.GetPipelineDefinition',
    'POST',
  ] as const
}

export function getPostXAmzTargetDataPipelineGetPipelineDefinitionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DataPipeline.GetPipelineDefinition']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=DataPipeline.GetPipelineDefinition']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DataPipeline.GetPipelineDefinition']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DataPipeline.GetPipelineDefinition']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDataPipelineGetPipelineDefinitionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=DataPipeline.GetPipelineDefinition'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDataPipelineGetPipelineDefinition<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DataPipeline.GetPipelineDefinition']['post']>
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
                (typeof client)['#X-Amz-Target=DataPipeline.GetPipelineDefinition']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DataPipeline.GetPipelineDefinition']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DataPipeline.GetPipelineDefinition']['post']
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
    const mutationDefaults = getPostXAmzTargetDataPipelineGetPipelineDefinitionMutationOptions<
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

export function getPostXAmzTargetDataPipelineListPipelinesMutationKey() {
  return [
    '#X-Amz-Target=DataPipeline.ListPipelines',
    '/#X-Amz-Target=DataPipeline.ListPipelines',
    'POST',
  ] as const
}

export function getPostXAmzTargetDataPipelineListPipelinesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DataPipeline.ListPipelines']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=DataPipeline.ListPipelines']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=DataPipeline.ListPipelines']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=DataPipeline.ListPipelines']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDataPipelineListPipelinesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=DataPipeline.ListPipelines'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDataPipelineListPipelines<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DataPipeline.ListPipelines']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=DataPipeline.ListPipelines']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=DataPipeline.ListPipelines']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DataPipeline.ListPipelines']['post']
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
    const mutationDefaults = getPostXAmzTargetDataPipelineListPipelinesMutationOptions<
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

export function getPostXAmzTargetDataPipelinePollForTaskMutationKey() {
  return [
    '#X-Amz-Target=DataPipeline.PollForTask',
    '/#X-Amz-Target=DataPipeline.PollForTask',
    'POST',
  ] as const
}

export function getPostXAmzTargetDataPipelinePollForTaskMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=DataPipeline.PollForTask']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=DataPipeline.PollForTask']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=DataPipeline.PollForTask']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=DataPipeline.PollForTask']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDataPipelinePollForTaskMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=DataPipeline.PollForTask'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDataPipelinePollForTask<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=DataPipeline.PollForTask']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=DataPipeline.PollForTask']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=DataPipeline.PollForTask']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DataPipeline.PollForTask']['post']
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
    const mutationDefaults = getPostXAmzTargetDataPipelinePollForTaskMutationOptions<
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

export function getPostXAmzTargetDataPipelinePutPipelineDefinitionMutationKey() {
  return [
    '#X-Amz-Target=DataPipeline.PutPipelineDefinition',
    '/#X-Amz-Target=DataPipeline.PutPipelineDefinition',
    'POST',
  ] as const
}

export function getPostXAmzTargetDataPipelinePutPipelineDefinitionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DataPipeline.PutPipelineDefinition']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=DataPipeline.PutPipelineDefinition']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DataPipeline.PutPipelineDefinition']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DataPipeline.PutPipelineDefinition']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDataPipelinePutPipelineDefinitionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=DataPipeline.PutPipelineDefinition'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDataPipelinePutPipelineDefinition<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DataPipeline.PutPipelineDefinition']['post']>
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
                (typeof client)['#X-Amz-Target=DataPipeline.PutPipelineDefinition']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DataPipeline.PutPipelineDefinition']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DataPipeline.PutPipelineDefinition']['post']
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
    const mutationDefaults = getPostXAmzTargetDataPipelinePutPipelineDefinitionMutationOptions<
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

export function getPostXAmzTargetDataPipelineQueryObjectsMutationKey() {
  return [
    '#X-Amz-Target=DataPipeline.QueryObjects',
    '/#X-Amz-Target=DataPipeline.QueryObjects',
    'POST',
  ] as const
}

export function getPostXAmzTargetDataPipelineQueryObjectsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DataPipeline.QueryObjects']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=DataPipeline.QueryObjects']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=DataPipeline.QueryObjects']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=DataPipeline.QueryObjects']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDataPipelineQueryObjectsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=DataPipeline.QueryObjects'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDataPipelineQueryObjects<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DataPipeline.QueryObjects']['post']>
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
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=DataPipeline.QueryObjects']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=DataPipeline.QueryObjects']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DataPipeline.QueryObjects']['post']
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
    const mutationDefaults = getPostXAmzTargetDataPipelineQueryObjectsMutationOptions<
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

export function getPostXAmzTargetDataPipelineRemoveTagsMutationKey() {
  return [
    '#X-Amz-Target=DataPipeline.RemoveTags',
    '/#X-Amz-Target=DataPipeline.RemoveTags',
    'POST',
  ] as const
}

export function getPostXAmzTargetDataPipelineRemoveTagsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=DataPipeline.RemoveTags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=DataPipeline.RemoveTags']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=DataPipeline.RemoveTags']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=DataPipeline.RemoveTags']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDataPipelineRemoveTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=DataPipeline.RemoveTags'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDataPipelineRemoveTags<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=DataPipeline.RemoveTags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=DataPipeline.RemoveTags']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=DataPipeline.RemoveTags']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=DataPipeline.RemoveTags']['post']>[1]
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
    const mutationDefaults = getPostXAmzTargetDataPipelineRemoveTagsMutationOptions<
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

export function getPostXAmzTargetDataPipelineReportTaskProgressMutationKey() {
  return [
    '#X-Amz-Target=DataPipeline.ReportTaskProgress',
    '/#X-Amz-Target=DataPipeline.ReportTaskProgress',
    'POST',
  ] as const
}

export function getPostXAmzTargetDataPipelineReportTaskProgressMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DataPipeline.ReportTaskProgress']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=DataPipeline.ReportTaskProgress']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=DataPipeline.ReportTaskProgress']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DataPipeline.ReportTaskProgress']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDataPipelineReportTaskProgressMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=DataPipeline.ReportTaskProgress'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDataPipelineReportTaskProgress<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DataPipeline.ReportTaskProgress']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=DataPipeline.ReportTaskProgress']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DataPipeline.ReportTaskProgress']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DataPipeline.ReportTaskProgress']['post']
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
    const mutationDefaults = getPostXAmzTargetDataPipelineReportTaskProgressMutationOptions<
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

export function getPostXAmzTargetDataPipelineReportTaskRunnerHeartbeatMutationKey() {
  return [
    '#X-Amz-Target=DataPipeline.ReportTaskRunnerHeartbeat',
    '/#X-Amz-Target=DataPipeline.ReportTaskRunnerHeartbeat',
    'POST',
  ] as const
}

export function getPostXAmzTargetDataPipelineReportTaskRunnerHeartbeatMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DataPipeline.ReportTaskRunnerHeartbeat']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=DataPipeline.ReportTaskRunnerHeartbeat']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DataPipeline.ReportTaskRunnerHeartbeat']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DataPipeline.ReportTaskRunnerHeartbeat']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDataPipelineReportTaskRunnerHeartbeatMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=DataPipeline.ReportTaskRunnerHeartbeat'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDataPipelineReportTaskRunnerHeartbeat<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DataPipeline.ReportTaskRunnerHeartbeat']['post']>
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
                (typeof client)['#X-Amz-Target=DataPipeline.ReportTaskRunnerHeartbeat']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DataPipeline.ReportTaskRunnerHeartbeat']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DataPipeline.ReportTaskRunnerHeartbeat']['post']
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
    const mutationDefaults = getPostXAmzTargetDataPipelineReportTaskRunnerHeartbeatMutationOptions<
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

export function getPostXAmzTargetDataPipelineSetStatusMutationKey() {
  return [
    '#X-Amz-Target=DataPipeline.SetStatus',
    '/#X-Amz-Target=DataPipeline.SetStatus',
    'POST',
  ] as const
}

export function getPostXAmzTargetDataPipelineSetStatusMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=DataPipeline.SetStatus']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=DataPipeline.SetStatus']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=DataPipeline.SetStatus']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=DataPipeline.SetStatus']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDataPipelineSetStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=DataPipeline.SetStatus'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDataPipelineSetStatus<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=DataPipeline.SetStatus']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=DataPipeline.SetStatus']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=DataPipeline.SetStatus']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=DataPipeline.SetStatus']['post']>[1]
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
    const mutationDefaults = getPostXAmzTargetDataPipelineSetStatusMutationOptions<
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

export function getPostXAmzTargetDataPipelineSetTaskStatusMutationKey() {
  return [
    '#X-Amz-Target=DataPipeline.SetTaskStatus',
    '/#X-Amz-Target=DataPipeline.SetTaskStatus',
    'POST',
  ] as const
}

export function getPostXAmzTargetDataPipelineSetTaskStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DataPipeline.SetTaskStatus']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=DataPipeline.SetTaskStatus']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=DataPipeline.SetTaskStatus']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=DataPipeline.SetTaskStatus']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDataPipelineSetTaskStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=DataPipeline.SetTaskStatus'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDataPipelineSetTaskStatus<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DataPipeline.SetTaskStatus']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=DataPipeline.SetTaskStatus']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=DataPipeline.SetTaskStatus']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DataPipeline.SetTaskStatus']['post']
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
    const mutationDefaults = getPostXAmzTargetDataPipelineSetTaskStatusMutationOptions<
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

export function getPostXAmzTargetDataPipelineValidatePipelineDefinitionMutationKey() {
  return [
    '#X-Amz-Target=DataPipeline.ValidatePipelineDefinition',
    '/#X-Amz-Target=DataPipeline.ValidatePipelineDefinition',
    'POST',
  ] as const
}

export function getPostXAmzTargetDataPipelineValidatePipelineDefinitionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DataPipeline.ValidatePipelineDefinition']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=DataPipeline.ValidatePipelineDefinition']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DataPipeline.ValidatePipelineDefinition']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DataPipeline.ValidatePipelineDefinition']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDataPipelineValidatePipelineDefinitionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=DataPipeline.ValidatePipelineDefinition'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDataPipelineValidatePipelineDefinition<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DataPipeline.ValidatePipelineDefinition']['post']>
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
                (typeof client)['#X-Amz-Target=DataPipeline.ValidatePipelineDefinition']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DataPipeline.ValidatePipelineDefinition']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DataPipeline.ValidatePipelineDefinition']['post']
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
    const mutationDefaults = getPostXAmzTargetDataPipelineValidatePipelineDefinitionMutationOptions<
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
