import { useMutation, mutationOptions } from '@tanstack/preact-query'
import type { UseMutationOptions, QueryClient } from '@tanstack/preact-query'
import { client } from '../lib'

export function getXAmzTargetAWSMPEntitlementServiceGetEntitlementsKey() {
  return ['#X-Amz-Target=AWSMPEntitlementService.GetEntitlements'] as const
}

export function getPostXAmzTargetAWSMPEntitlementServiceGetEntitlementsMutationKey() {
  return [
    '#X-Amz-Target=AWSMPEntitlementService.GetEntitlements',
    '/#X-Amz-Target=AWSMPEntitlementService.GetEntitlements',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSMPEntitlementServiceGetEntitlementsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSMPEntitlementService.GetEntitlements']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSMPEntitlementService.GetEntitlements']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSMPEntitlementService.GetEntitlements']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSMPEntitlementService.GetEntitlements']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSMPEntitlementServiceGetEntitlementsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSMPEntitlementService.GetEntitlements'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostXAmzTargetAWSMPEntitlementServiceGetEntitlements<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSMPEntitlementService.GetEntitlements']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['#X-Amz-Target=AWSMPEntitlementService.GetEntitlements']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['#X-Amz-Target=AWSMPEntitlementService.GetEntitlements']['post']
          >[0]
          options: Parameters<
            (typeof client)['#X-Amz-Target=AWSMPEntitlementService.GetEntitlements']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostXAmzTargetAWSMPEntitlementServiceGetEntitlementsMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
