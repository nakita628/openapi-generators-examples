import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getXAmzTargetAWSMPMeteringServiceBatchMeterUsageKey() {
  return ['#X-Amz-Target=AWSMPMeteringService.BatchMeterUsage'] as const
}

export function getXAmzTargetAWSMPMeteringServiceMeterUsageKey() {
  return ['#X-Amz-Target=AWSMPMeteringService.MeterUsage'] as const
}

export function getXAmzTargetAWSMPMeteringServiceRegisterUsageKey() {
  return ['#X-Amz-Target=AWSMPMeteringService.RegisterUsage'] as const
}

export function getXAmzTargetAWSMPMeteringServiceResolveCustomerKey() {
  return ['#X-Amz-Target=AWSMPMeteringService.ResolveCustomer'] as const
}

export function getPostXAmzTargetAWSMPMeteringServiceBatchMeterUsageMutationKey() {
  return [
    '#X-Amz-Target=AWSMPMeteringService.BatchMeterUsage',
    '/#X-Amz-Target=AWSMPMeteringService.BatchMeterUsage',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSMPMeteringServiceBatchMeterUsageMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSMPMeteringService.BatchMeterUsage']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSMPMeteringService.BatchMeterUsage']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSMPMeteringService.BatchMeterUsage']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSMPMeteringService.BatchMeterUsage']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSMPMeteringServiceBatchMeterUsageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSMPMeteringService.BatchMeterUsage'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSMPMeteringServiceBatchMeterUsage<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSMPMeteringService.BatchMeterUsage']['post']>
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
                (typeof client)['#X-Amz-Target=AWSMPMeteringService.BatchMeterUsage']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSMPMeteringService.BatchMeterUsage']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSMPMeteringService.BatchMeterUsage']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSMPMeteringServiceBatchMeterUsageMutationOptions<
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

export function getPostXAmzTargetAWSMPMeteringServiceMeterUsageMutationKey() {
  return [
    '#X-Amz-Target=AWSMPMeteringService.MeterUsage',
    '/#X-Amz-Target=AWSMPMeteringService.MeterUsage',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSMPMeteringServiceMeterUsageMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSMPMeteringService.MeterUsage']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSMPMeteringService.MeterUsage']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSMPMeteringService.MeterUsage']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSMPMeteringService.MeterUsage']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSMPMeteringServiceMeterUsageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSMPMeteringService.MeterUsage'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSMPMeteringServiceMeterUsage<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSMPMeteringService.MeterUsage']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSMPMeteringService.MeterUsage']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSMPMeteringService.MeterUsage']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSMPMeteringService.MeterUsage']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSMPMeteringServiceMeterUsageMutationOptions<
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

export function getPostXAmzTargetAWSMPMeteringServiceRegisterUsageMutationKey() {
  return [
    '#X-Amz-Target=AWSMPMeteringService.RegisterUsage',
    '/#X-Amz-Target=AWSMPMeteringService.RegisterUsage',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSMPMeteringServiceRegisterUsageMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSMPMeteringService.RegisterUsage']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSMPMeteringService.RegisterUsage']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSMPMeteringService.RegisterUsage']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSMPMeteringService.RegisterUsage']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSMPMeteringServiceRegisterUsageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSMPMeteringService.RegisterUsage'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSMPMeteringServiceRegisterUsage<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSMPMeteringService.RegisterUsage']['post']>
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
                (typeof client)['#X-Amz-Target=AWSMPMeteringService.RegisterUsage']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSMPMeteringService.RegisterUsage']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSMPMeteringService.RegisterUsage']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSMPMeteringServiceRegisterUsageMutationOptions<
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

export function getPostXAmzTargetAWSMPMeteringServiceResolveCustomerMutationKey() {
  return [
    '#X-Amz-Target=AWSMPMeteringService.ResolveCustomer',
    '/#X-Amz-Target=AWSMPMeteringService.ResolveCustomer',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSMPMeteringServiceResolveCustomerMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSMPMeteringService.ResolveCustomer']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSMPMeteringService.ResolveCustomer']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSMPMeteringService.ResolveCustomer']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSMPMeteringService.ResolveCustomer']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSMPMeteringServiceResolveCustomerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSMPMeteringService.ResolveCustomer'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSMPMeteringServiceResolveCustomer<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSMPMeteringService.ResolveCustomer']['post']>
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
                (typeof client)['#X-Amz-Target=AWSMPMeteringService.ResolveCustomer']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSMPMeteringService.ResolveCustomer']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSMPMeteringService.ResolveCustomer']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSMPMeteringServiceResolveCustomerMutationOptions<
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
