import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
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

export function getPostXAmzTargetAWSMPMeteringServiceBatchMeterUsageKey() {
  return [
    '#X-Amz-Target=AWSMPMeteringService.BatchMeterUsage',
    '/#X-Amz-Target=AWSMPMeteringService.BatchMeterUsage',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSMPMeteringServiceBatchMeterUsage<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSMPMeteringService.BatchMeterUsage']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSMPMeteringService.BatchMeterUsage']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSMPMeteringService.BatchMeterUsage']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSMPMeteringService.BatchMeterUsage']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSMPMeteringServiceBatchMeterUsageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSMPMeteringService.BatchMeterUsage']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSMPMeteringService.BatchMeterUsage']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSMPMeteringService.BatchMeterUsage']['post']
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
              (typeof client)['#X-Amz-Target=AWSMPMeteringService.BatchMeterUsage']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSMPMeteringService.BatchMeterUsage']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSMPMeteringService.BatchMeterUsage'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSMPMeteringServiceMeterUsageKey() {
  return [
    '#X-Amz-Target=AWSMPMeteringService.MeterUsage',
    '/#X-Amz-Target=AWSMPMeteringService.MeterUsage',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSMPMeteringServiceMeterUsage<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSMPMeteringService.MeterUsage']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSMPMeteringService.MeterUsage']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSMPMeteringService.MeterUsage']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSMPMeteringService.MeterUsage']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSMPMeteringServiceMeterUsageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSMPMeteringService.MeterUsage']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSMPMeteringService.MeterUsage']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSMPMeteringService.MeterUsage']['post']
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
              (typeof client)['#X-Amz-Target=AWSMPMeteringService.MeterUsage']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSMPMeteringService.MeterUsage']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSMPMeteringService.MeterUsage'].post(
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

export function getPostXAmzTargetAWSMPMeteringServiceRegisterUsageKey() {
  return [
    '#X-Amz-Target=AWSMPMeteringService.RegisterUsage',
    '/#X-Amz-Target=AWSMPMeteringService.RegisterUsage',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSMPMeteringServiceRegisterUsage<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSMPMeteringService.RegisterUsage']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSMPMeteringService.RegisterUsage']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSMPMeteringService.RegisterUsage']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSMPMeteringService.RegisterUsage']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSMPMeteringServiceRegisterUsageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSMPMeteringService.RegisterUsage']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSMPMeteringService.RegisterUsage']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSMPMeteringService.RegisterUsage']['post']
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
              (typeof client)['#X-Amz-Target=AWSMPMeteringService.RegisterUsage']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSMPMeteringService.RegisterUsage']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSMPMeteringService.RegisterUsage'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSMPMeteringServiceResolveCustomerKey() {
  return [
    '#X-Amz-Target=AWSMPMeteringService.ResolveCustomer',
    '/#X-Amz-Target=AWSMPMeteringService.ResolveCustomer',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSMPMeteringServiceResolveCustomer<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSMPMeteringService.ResolveCustomer']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSMPMeteringService.ResolveCustomer']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSMPMeteringService.ResolveCustomer']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSMPMeteringService.ResolveCustomer']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSMPMeteringServiceResolveCustomerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSMPMeteringService.ResolveCustomer']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSMPMeteringService.ResolveCustomer']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSMPMeteringService.ResolveCustomer']['post']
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
              (typeof client)['#X-Amz-Target=AWSMPMeteringService.ResolveCustomer']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSMPMeteringService.ResolveCustomer']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSMPMeteringService.ResolveCustomer'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
