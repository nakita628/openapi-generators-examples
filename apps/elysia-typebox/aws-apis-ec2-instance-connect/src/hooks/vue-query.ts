import { useMutation, mutationOptions } from '@tanstack/vue-query'
import type { UseMutationOptions, QueryClient } from '@tanstack/vue-query'
import { client } from '../lib'

export function getXAmzTargetAWSEC2InstanceConnectServiceSendSSHPublicKeyKey() {
  return ['#X-Amz-Target=AWSEC2InstanceConnectService.SendSSHPublicKey'] as const
}

export function getXAmzTargetAWSEC2InstanceConnectServiceSendSerialConsoleSSHPublicKeyKey() {
  return ['#X-Amz-Target=AWSEC2InstanceConnectService.SendSerialConsoleSSHPublicKey'] as const
}

export function getPostXAmzTargetAWSEC2InstanceConnectServiceSendSSHPublicKeyMutationKey() {
  return [
    '#X-Amz-Target=AWSEC2InstanceConnectService.SendSSHPublicKey',
    '/#X-Amz-Target=AWSEC2InstanceConnectService.SendSSHPublicKey',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSEC2InstanceConnectServiceSendSSHPublicKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSEC2InstanceConnectService.SendSSHPublicKey']['post']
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
          (typeof client)['#X-Amz-Target=AWSEC2InstanceConnectService.SendSSHPublicKey']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSEC2InstanceConnectService.SendSSHPublicKey']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSEC2InstanceConnectService.SendSSHPublicKey']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSEC2InstanceConnectServiceSendSSHPublicKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSEC2InstanceConnectService.SendSSHPublicKey'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostXAmzTargetAWSEC2InstanceConnectServiceSendSSHPublicKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSEC2InstanceConnectService.SendSSHPublicKey']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSEC2InstanceConnectService.SendSSHPublicKey']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSEC2InstanceConnectService.SendSSHPublicKey']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSEC2InstanceConnectService.SendSSHPublicKey']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostXAmzTargetAWSEC2InstanceConnectServiceSendSSHPublicKeyMutationOptions<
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

export function getPostXAmzTargetAWSEC2InstanceConnectServiceSendSerialConsoleSSHPublicKeyMutationKey() {
  return [
    '#X-Amz-Target=AWSEC2InstanceConnectService.SendSerialConsoleSSHPublicKey',
    '/#X-Amz-Target=AWSEC2InstanceConnectService.SendSerialConsoleSSHPublicKey',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSEC2InstanceConnectServiceSendSerialConsoleSSHPublicKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSEC2InstanceConnectService.SendSerialConsoleSSHPublicKey']['post']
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
          (typeof client)['#X-Amz-Target=AWSEC2InstanceConnectService.SendSerialConsoleSSHPublicKey']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSEC2InstanceConnectService.SendSerialConsoleSSHPublicKey']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSEC2InstanceConnectService.SendSerialConsoleSSHPublicKey']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSEC2InstanceConnectServiceSendSerialConsoleSSHPublicKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSEC2InstanceConnectService.SendSerialConsoleSSHPublicKey'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostXAmzTargetAWSEC2InstanceConnectServiceSendSerialConsoleSSHPublicKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSEC2InstanceConnectService.SendSerialConsoleSSHPublicKey']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSEC2InstanceConnectService.SendSerialConsoleSSHPublicKey']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSEC2InstanceConnectService.SendSerialConsoleSSHPublicKey']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSEC2InstanceConnectService.SendSerialConsoleSSHPublicKey']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostXAmzTargetAWSEC2InstanceConnectServiceSendSerialConsoleSSHPublicKeyMutationOptions<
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
