import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getGetDeploymentsKey() {
  return ['GetDeployments'] as const
}

export function getGetDeviceRegistrationKey() {
  return ['GetDeviceRegistration'] as const
}

export function getSendHeartbeatKey() {
  return ['SendHeartbeat'] as const
}

export function getPostGetDeploymentsMutationKey() {
  return ['GetDeployments', '/GetDeployments', 'POST'] as const
}

export function getPostGetDeploymentsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.GetDeployments.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.GetDeployments.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.GetDeployments.post>[0]
      options?: Parameters<typeof client.GetDeployments.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGetDeploymentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.GetDeployments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGetDeployments<
  TError = Exclude<Awaited<ReturnType<typeof client.GetDeployments.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.GetDeployments.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.GetDeployments.post>[0]
            options?: Parameters<typeof client.GetDeployments.post>[1]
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
    const mutationDefaults = getPostGetDeploymentsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostGetDeviceRegistrationMutationKey() {
  return ['GetDeviceRegistration', '/GetDeviceRegistration', 'POST'] as const
}

export function getPostGetDeviceRegistrationMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.GetDeviceRegistration.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.GetDeviceRegistration.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.GetDeviceRegistration.post>[0]
      options?: Parameters<typeof client.GetDeviceRegistration.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGetDeviceRegistrationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.GetDeviceRegistration.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGetDeviceRegistration<
  TError = Exclude<Awaited<ReturnType<typeof client.GetDeviceRegistration.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.GetDeviceRegistration.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.GetDeviceRegistration.post>[0]
            options?: Parameters<typeof client.GetDeviceRegistration.post>[1]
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
    const mutationDefaults = getPostGetDeviceRegistrationMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSendHeartbeatMutationKey() {
  return ['SendHeartbeat', '/SendHeartbeat', 'POST'] as const
}

export function getPostSendHeartbeatMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.SendHeartbeat.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.SendHeartbeat.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.SendHeartbeat.post>[0]
      options?: Parameters<typeof client.SendHeartbeat.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSendHeartbeatMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.SendHeartbeat.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSendHeartbeat<
  TError = Exclude<Awaited<ReturnType<typeof client.SendHeartbeat.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.SendHeartbeat.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.SendHeartbeat.post>[0]
            options?: Parameters<typeof client.SendHeartbeat.post>[1]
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
    const mutationDefaults = getPostSendHeartbeatMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
