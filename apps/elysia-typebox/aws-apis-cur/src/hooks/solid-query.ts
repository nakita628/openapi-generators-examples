import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getXAmzTargetAWSOrigamiServiceGatewayServiceDeleteReportDefinitionKey() {
  return ['#X-Amz-Target=AWSOrigamiServiceGatewayService.DeleteReportDefinition'] as const
}

export function getXAmzTargetAWSOrigamiServiceGatewayServiceDescribeReportDefinitionsKey() {
  return ['#X-Amz-Target=AWSOrigamiServiceGatewayService.DescribeReportDefinitions'] as const
}

export function getXAmzTargetAWSOrigamiServiceGatewayServiceModifyReportDefinitionKey() {
  return ['#X-Amz-Target=AWSOrigamiServiceGatewayService.ModifyReportDefinition'] as const
}

export function getXAmzTargetAWSOrigamiServiceGatewayServicePutReportDefinitionKey() {
  return ['#X-Amz-Target=AWSOrigamiServiceGatewayService.PutReportDefinition'] as const
}

export function getPostXAmzTargetAWSOrigamiServiceGatewayServiceDeleteReportDefinitionMutationKey() {
  return [
    '#X-Amz-Target=AWSOrigamiServiceGatewayService.DeleteReportDefinition',
    '/#X-Amz-Target=AWSOrigamiServiceGatewayService.DeleteReportDefinition',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSOrigamiServiceGatewayServiceDeleteReportDefinitionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSOrigamiServiceGatewayService.DeleteReportDefinition']['post']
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
          (typeof client)['#X-Amz-Target=AWSOrigamiServiceGatewayService.DeleteReportDefinition']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrigamiServiceGatewayService.DeleteReportDefinition']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrigamiServiceGatewayService.DeleteReportDefinition']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSOrigamiServiceGatewayServiceDeleteReportDefinitionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSOrigamiServiceGatewayService.DeleteReportDefinition'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSOrigamiServiceGatewayServiceDeleteReportDefinition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSOrigamiServiceGatewayService.DeleteReportDefinition']['post']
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
                (typeof client)['#X-Amz-Target=AWSOrigamiServiceGatewayService.DeleteReportDefinition']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrigamiServiceGatewayService.DeleteReportDefinition']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrigamiServiceGatewayService.DeleteReportDefinition']['post']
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
      getPostXAmzTargetAWSOrigamiServiceGatewayServiceDeleteReportDefinitionMutationOptions<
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

export function getPostXAmzTargetAWSOrigamiServiceGatewayServiceDescribeReportDefinitionsMutationKey() {
  return [
    '#X-Amz-Target=AWSOrigamiServiceGatewayService.DescribeReportDefinitions',
    '/#X-Amz-Target=AWSOrigamiServiceGatewayService.DescribeReportDefinitions',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSOrigamiServiceGatewayServiceDescribeReportDefinitionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSOrigamiServiceGatewayService.DescribeReportDefinitions']['post']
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
          (typeof client)['#X-Amz-Target=AWSOrigamiServiceGatewayService.DescribeReportDefinitions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrigamiServiceGatewayService.DescribeReportDefinitions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrigamiServiceGatewayService.DescribeReportDefinitions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSOrigamiServiceGatewayServiceDescribeReportDefinitionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSOrigamiServiceGatewayService.DescribeReportDefinitions'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSOrigamiServiceGatewayServiceDescribeReportDefinitions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSOrigamiServiceGatewayService.DescribeReportDefinitions']['post']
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
                (typeof client)['#X-Amz-Target=AWSOrigamiServiceGatewayService.DescribeReportDefinitions']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrigamiServiceGatewayService.DescribeReportDefinitions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrigamiServiceGatewayService.DescribeReportDefinitions']['post']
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
      getPostXAmzTargetAWSOrigamiServiceGatewayServiceDescribeReportDefinitionsMutationOptions<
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

export function getPostXAmzTargetAWSOrigamiServiceGatewayServiceModifyReportDefinitionMutationKey() {
  return [
    '#X-Amz-Target=AWSOrigamiServiceGatewayService.ModifyReportDefinition',
    '/#X-Amz-Target=AWSOrigamiServiceGatewayService.ModifyReportDefinition',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSOrigamiServiceGatewayServiceModifyReportDefinitionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSOrigamiServiceGatewayService.ModifyReportDefinition']['post']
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
          (typeof client)['#X-Amz-Target=AWSOrigamiServiceGatewayService.ModifyReportDefinition']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrigamiServiceGatewayService.ModifyReportDefinition']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrigamiServiceGatewayService.ModifyReportDefinition']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSOrigamiServiceGatewayServiceModifyReportDefinitionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSOrigamiServiceGatewayService.ModifyReportDefinition'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSOrigamiServiceGatewayServiceModifyReportDefinition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSOrigamiServiceGatewayService.ModifyReportDefinition']['post']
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
                (typeof client)['#X-Amz-Target=AWSOrigamiServiceGatewayService.ModifyReportDefinition']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrigamiServiceGatewayService.ModifyReportDefinition']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrigamiServiceGatewayService.ModifyReportDefinition']['post']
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
      getPostXAmzTargetAWSOrigamiServiceGatewayServiceModifyReportDefinitionMutationOptions<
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

export function getPostXAmzTargetAWSOrigamiServiceGatewayServicePutReportDefinitionMutationKey() {
  return [
    '#X-Amz-Target=AWSOrigamiServiceGatewayService.PutReportDefinition',
    '/#X-Amz-Target=AWSOrigamiServiceGatewayService.PutReportDefinition',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSOrigamiServiceGatewayServicePutReportDefinitionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSOrigamiServiceGatewayService.PutReportDefinition']['post']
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
          (typeof client)['#X-Amz-Target=AWSOrigamiServiceGatewayService.PutReportDefinition']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrigamiServiceGatewayService.PutReportDefinition']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrigamiServiceGatewayService.PutReportDefinition']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSOrigamiServiceGatewayServicePutReportDefinitionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSOrigamiServiceGatewayService.PutReportDefinition'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSOrigamiServiceGatewayServicePutReportDefinition<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSOrigamiServiceGatewayService.PutReportDefinition']['post']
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
                (typeof client)['#X-Amz-Target=AWSOrigamiServiceGatewayService.PutReportDefinition']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrigamiServiceGatewayService.PutReportDefinition']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrigamiServiceGatewayService.PutReportDefinition']['post']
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
      getPostXAmzTargetAWSOrigamiServiceGatewayServicePutReportDefinitionMutationOptions<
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
