import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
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

export function getPostXAmzTargetDataPipelineActivatePipelineKey() {
  return [
    '#X-Amz-Target=DataPipeline.ActivatePipeline',
    '/#X-Amz-Target=DataPipeline.ActivatePipeline',
    'POST',
  ] as const
}

export function usePostXAmzTargetDataPipelineActivatePipeline<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DataPipeline.ActivatePipeline']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=DataPipeline.ActivatePipeline']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=DataPipeline.ActivatePipeline']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=DataPipeline.ActivatePipeline']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetDataPipelineActivatePipelineKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=DataPipeline.ActivatePipeline']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=DataPipeline.ActivatePipeline']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=DataPipeline.ActivatePipeline']['post']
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
              (typeof client)['#X-Amz-Target=DataPipeline.ActivatePipeline']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DataPipeline.ActivatePipeline']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=DataPipeline.ActivatePipeline'].post(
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

export function getPostXAmzTargetDataPipelineAddTagsKey() {
  return [
    '#X-Amz-Target=DataPipeline.AddTags',
    '/#X-Amz-Target=DataPipeline.AddTags',
    'POST',
  ] as const
}

export function usePostXAmzTargetDataPipelineAddTags<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=DataPipeline.AddTags']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=DataPipeline.AddTags']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=DataPipeline.AddTags']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=DataPipeline.AddTags']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetDataPipelineAddTagsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=DataPipeline.AddTags']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=DataPipeline.AddTags']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=DataPipeline.AddTags']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=DataPipeline.AddTags']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=DataPipeline.AddTags']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=DataPipeline.AddTags'].post(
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

export function getPostXAmzTargetDataPipelineCreatePipelineKey() {
  return [
    '#X-Amz-Target=DataPipeline.CreatePipeline',
    '/#X-Amz-Target=DataPipeline.CreatePipeline',
    'POST',
  ] as const
}

export function usePostXAmzTargetDataPipelineCreatePipeline<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DataPipeline.CreatePipeline']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=DataPipeline.CreatePipeline']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=DataPipeline.CreatePipeline']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=DataPipeline.CreatePipeline']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetDataPipelineCreatePipelineKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=DataPipeline.CreatePipeline']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=DataPipeline.CreatePipeline']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=DataPipeline.CreatePipeline']['post']>[1]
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
              (typeof client)['#X-Amz-Target=DataPipeline.CreatePipeline']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DataPipeline.CreatePipeline']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=DataPipeline.CreatePipeline'].post(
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

export function getPostXAmzTargetDataPipelineDeactivatePipelineKey() {
  return [
    '#X-Amz-Target=DataPipeline.DeactivatePipeline',
    '/#X-Amz-Target=DataPipeline.DeactivatePipeline',
    'POST',
  ] as const
}

export function usePostXAmzTargetDataPipelineDeactivatePipeline<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DataPipeline.DeactivatePipeline']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=DataPipeline.DeactivatePipeline']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=DataPipeline.DeactivatePipeline']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DataPipeline.DeactivatePipeline']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetDataPipelineDeactivatePipelineKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=DataPipeline.DeactivatePipeline']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=DataPipeline.DeactivatePipeline']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=DataPipeline.DeactivatePipeline']['post']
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
              (typeof client)['#X-Amz-Target=DataPipeline.DeactivatePipeline']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DataPipeline.DeactivatePipeline']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=DataPipeline.DeactivatePipeline'].post(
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

export function getPostXAmzTargetDataPipelineDeletePipelineKey() {
  return [
    '#X-Amz-Target=DataPipeline.DeletePipeline',
    '/#X-Amz-Target=DataPipeline.DeletePipeline',
    'POST',
  ] as const
}

export function usePostXAmzTargetDataPipelineDeletePipeline<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DataPipeline.DeletePipeline']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=DataPipeline.DeletePipeline']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=DataPipeline.DeletePipeline']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=DataPipeline.DeletePipeline']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetDataPipelineDeletePipelineKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=DataPipeline.DeletePipeline']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=DataPipeline.DeletePipeline']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=DataPipeline.DeletePipeline']['post']>[1]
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
              (typeof client)['#X-Amz-Target=DataPipeline.DeletePipeline']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DataPipeline.DeletePipeline']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=DataPipeline.DeletePipeline'].post(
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

export function getPostXAmzTargetDataPipelineDescribeObjectsKey() {
  return [
    '#X-Amz-Target=DataPipeline.DescribeObjects',
    '/#X-Amz-Target=DataPipeline.DescribeObjects',
    'POST',
  ] as const
}

export function usePostXAmzTargetDataPipelineDescribeObjects<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DataPipeline.DescribeObjects']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=DataPipeline.DescribeObjects']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=DataPipeline.DescribeObjects']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=DataPipeline.DescribeObjects']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetDataPipelineDescribeObjectsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=DataPipeline.DescribeObjects']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=DataPipeline.DescribeObjects']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=DataPipeline.DescribeObjects']['post']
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
              (typeof client)['#X-Amz-Target=DataPipeline.DescribeObjects']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DataPipeline.DescribeObjects']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=DataPipeline.DescribeObjects'].post(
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

export function getPostXAmzTargetDataPipelineDescribePipelinesKey() {
  return [
    '#X-Amz-Target=DataPipeline.DescribePipelines',
    '/#X-Amz-Target=DataPipeline.DescribePipelines',
    'POST',
  ] as const
}

export function usePostXAmzTargetDataPipelineDescribePipelines<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DataPipeline.DescribePipelines']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=DataPipeline.DescribePipelines']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=DataPipeline.DescribePipelines']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DataPipeline.DescribePipelines']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetDataPipelineDescribePipelinesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=DataPipeline.DescribePipelines']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=DataPipeline.DescribePipelines']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=DataPipeline.DescribePipelines']['post']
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
              (typeof client)['#X-Amz-Target=DataPipeline.DescribePipelines']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DataPipeline.DescribePipelines']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=DataPipeline.DescribePipelines'].post(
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

export function getPostXAmzTargetDataPipelineEvaluateExpressionKey() {
  return [
    '#X-Amz-Target=DataPipeline.EvaluateExpression',
    '/#X-Amz-Target=DataPipeline.EvaluateExpression',
    'POST',
  ] as const
}

export function usePostXAmzTargetDataPipelineEvaluateExpression<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DataPipeline.EvaluateExpression']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=DataPipeline.EvaluateExpression']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=DataPipeline.EvaluateExpression']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DataPipeline.EvaluateExpression']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetDataPipelineEvaluateExpressionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=DataPipeline.EvaluateExpression']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=DataPipeline.EvaluateExpression']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=DataPipeline.EvaluateExpression']['post']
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
              (typeof client)['#X-Amz-Target=DataPipeline.EvaluateExpression']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DataPipeline.EvaluateExpression']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=DataPipeline.EvaluateExpression'].post(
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

export function getPostXAmzTargetDataPipelineGetPipelineDefinitionKey() {
  return [
    '#X-Amz-Target=DataPipeline.GetPipelineDefinition',
    '/#X-Amz-Target=DataPipeline.GetPipelineDefinition',
    'POST',
  ] as const
}

export function usePostXAmzTargetDataPipelineGetPipelineDefinition<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DataPipeline.GetPipelineDefinition']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=DataPipeline.GetPipelineDefinition']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DataPipeline.GetPipelineDefinition']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DataPipeline.GetPipelineDefinition']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetDataPipelineGetPipelineDefinitionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=DataPipeline.GetPipelineDefinition']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=DataPipeline.GetPipelineDefinition']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=DataPipeline.GetPipelineDefinition']['post']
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
              (typeof client)['#X-Amz-Target=DataPipeline.GetPipelineDefinition']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DataPipeline.GetPipelineDefinition']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=DataPipeline.GetPipelineDefinition'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetDataPipelineListPipelinesKey() {
  return [
    '#X-Amz-Target=DataPipeline.ListPipelines',
    '/#X-Amz-Target=DataPipeline.ListPipelines',
    'POST',
  ] as const
}

export function usePostXAmzTargetDataPipelineListPipelines<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DataPipeline.ListPipelines']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=DataPipeline.ListPipelines']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=DataPipeline.ListPipelines']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=DataPipeline.ListPipelines']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetDataPipelineListPipelinesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=DataPipeline.ListPipelines']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=DataPipeline.ListPipelines']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=DataPipeline.ListPipelines']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=DataPipeline.ListPipelines']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DataPipeline.ListPipelines']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=DataPipeline.ListPipelines'].post(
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

export function getPostXAmzTargetDataPipelinePollForTaskKey() {
  return [
    '#X-Amz-Target=DataPipeline.PollForTask',
    '/#X-Amz-Target=DataPipeline.PollForTask',
    'POST',
  ] as const
}

export function usePostXAmzTargetDataPipelinePollForTask<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=DataPipeline.PollForTask']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=DataPipeline.PollForTask']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=DataPipeline.PollForTask']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=DataPipeline.PollForTask']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetDataPipelinePollForTaskKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=DataPipeline.PollForTask']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=DataPipeline.PollForTask']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=DataPipeline.PollForTask']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=DataPipeline.PollForTask']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DataPipeline.PollForTask']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=DataPipeline.PollForTask'].post(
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

export function getPostXAmzTargetDataPipelinePutPipelineDefinitionKey() {
  return [
    '#X-Amz-Target=DataPipeline.PutPipelineDefinition',
    '/#X-Amz-Target=DataPipeline.PutPipelineDefinition',
    'POST',
  ] as const
}

export function usePostXAmzTargetDataPipelinePutPipelineDefinition<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DataPipeline.PutPipelineDefinition']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=DataPipeline.PutPipelineDefinition']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DataPipeline.PutPipelineDefinition']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DataPipeline.PutPipelineDefinition']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetDataPipelinePutPipelineDefinitionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=DataPipeline.PutPipelineDefinition']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=DataPipeline.PutPipelineDefinition']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=DataPipeline.PutPipelineDefinition']['post']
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
              (typeof client)['#X-Amz-Target=DataPipeline.PutPipelineDefinition']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DataPipeline.PutPipelineDefinition']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=DataPipeline.PutPipelineDefinition'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetDataPipelineQueryObjectsKey() {
  return [
    '#X-Amz-Target=DataPipeline.QueryObjects',
    '/#X-Amz-Target=DataPipeline.QueryObjects',
    'POST',
  ] as const
}

export function usePostXAmzTargetDataPipelineQueryObjects<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DataPipeline.QueryObjects']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=DataPipeline.QueryObjects']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=DataPipeline.QueryObjects']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=DataPipeline.QueryObjects']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetDataPipelineQueryObjectsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=DataPipeline.QueryObjects']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=DataPipeline.QueryObjects']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=DataPipeline.QueryObjects']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=DataPipeline.QueryObjects']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DataPipeline.QueryObjects']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=DataPipeline.QueryObjects'].post(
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

export function getPostXAmzTargetDataPipelineRemoveTagsKey() {
  return [
    '#X-Amz-Target=DataPipeline.RemoveTags',
    '/#X-Amz-Target=DataPipeline.RemoveTags',
    'POST',
  ] as const
}

export function usePostXAmzTargetDataPipelineRemoveTags<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=DataPipeline.RemoveTags']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=DataPipeline.RemoveTags']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=DataPipeline.RemoveTags']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=DataPipeline.RemoveTags']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetDataPipelineRemoveTagsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=DataPipeline.RemoveTags']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=DataPipeline.RemoveTags']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=DataPipeline.RemoveTags']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=DataPipeline.RemoveTags']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=DataPipeline.RemoveTags']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=DataPipeline.RemoveTags'].post(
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

export function getPostXAmzTargetDataPipelineReportTaskProgressKey() {
  return [
    '#X-Amz-Target=DataPipeline.ReportTaskProgress',
    '/#X-Amz-Target=DataPipeline.ReportTaskProgress',
    'POST',
  ] as const
}

export function usePostXAmzTargetDataPipelineReportTaskProgress<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DataPipeline.ReportTaskProgress']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=DataPipeline.ReportTaskProgress']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=DataPipeline.ReportTaskProgress']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DataPipeline.ReportTaskProgress']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetDataPipelineReportTaskProgressKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=DataPipeline.ReportTaskProgress']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=DataPipeline.ReportTaskProgress']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=DataPipeline.ReportTaskProgress']['post']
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
              (typeof client)['#X-Amz-Target=DataPipeline.ReportTaskProgress']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DataPipeline.ReportTaskProgress']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=DataPipeline.ReportTaskProgress'].post(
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

export function getPostXAmzTargetDataPipelineReportTaskRunnerHeartbeatKey() {
  return [
    '#X-Amz-Target=DataPipeline.ReportTaskRunnerHeartbeat',
    '/#X-Amz-Target=DataPipeline.ReportTaskRunnerHeartbeat',
    'POST',
  ] as const
}

export function usePostXAmzTargetDataPipelineReportTaskRunnerHeartbeat<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DataPipeline.ReportTaskRunnerHeartbeat']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=DataPipeline.ReportTaskRunnerHeartbeat']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DataPipeline.ReportTaskRunnerHeartbeat']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DataPipeline.ReportTaskRunnerHeartbeat']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetDataPipelineReportTaskRunnerHeartbeatKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=DataPipeline.ReportTaskRunnerHeartbeat']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=DataPipeline.ReportTaskRunnerHeartbeat']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=DataPipeline.ReportTaskRunnerHeartbeat']['post']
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
              (typeof client)['#X-Amz-Target=DataPipeline.ReportTaskRunnerHeartbeat']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DataPipeline.ReportTaskRunnerHeartbeat']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=DataPipeline.ReportTaskRunnerHeartbeat'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetDataPipelineSetStatusKey() {
  return [
    '#X-Amz-Target=DataPipeline.SetStatus',
    '/#X-Amz-Target=DataPipeline.SetStatus',
    'POST',
  ] as const
}

export function usePostXAmzTargetDataPipelineSetStatus<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=DataPipeline.SetStatus']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=DataPipeline.SetStatus']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=DataPipeline.SetStatus']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=DataPipeline.SetStatus']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetDataPipelineSetStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=DataPipeline.SetStatus']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=DataPipeline.SetStatus']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=DataPipeline.SetStatus']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=DataPipeline.SetStatus']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=DataPipeline.SetStatus']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=DataPipeline.SetStatus'].post(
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

export function getPostXAmzTargetDataPipelineSetTaskStatusKey() {
  return [
    '#X-Amz-Target=DataPipeline.SetTaskStatus',
    '/#X-Amz-Target=DataPipeline.SetTaskStatus',
    'POST',
  ] as const
}

export function usePostXAmzTargetDataPipelineSetTaskStatus<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DataPipeline.SetTaskStatus']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=DataPipeline.SetTaskStatus']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=DataPipeline.SetTaskStatus']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=DataPipeline.SetTaskStatus']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetDataPipelineSetTaskStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=DataPipeline.SetTaskStatus']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=DataPipeline.SetTaskStatus']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=DataPipeline.SetTaskStatus']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=DataPipeline.SetTaskStatus']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DataPipeline.SetTaskStatus']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=DataPipeline.SetTaskStatus'].post(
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

export function getPostXAmzTargetDataPipelineValidatePipelineDefinitionKey() {
  return [
    '#X-Amz-Target=DataPipeline.ValidatePipelineDefinition',
    '/#X-Amz-Target=DataPipeline.ValidatePipelineDefinition',
    'POST',
  ] as const
}

export function usePostXAmzTargetDataPipelineValidatePipelineDefinition<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DataPipeline.ValidatePipelineDefinition']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=DataPipeline.ValidatePipelineDefinition']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DataPipeline.ValidatePipelineDefinition']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DataPipeline.ValidatePipelineDefinition']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetDataPipelineValidatePipelineDefinitionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=DataPipeline.ValidatePipelineDefinition']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=DataPipeline.ValidatePipelineDefinition']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=DataPipeline.ValidatePipelineDefinition']['post']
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
              (typeof client)['#X-Amz-Target=DataPipeline.ValidatePipelineDefinition']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DataPipeline.ValidatePipelineDefinition']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=DataPipeline.ValidatePipelineDefinition'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
