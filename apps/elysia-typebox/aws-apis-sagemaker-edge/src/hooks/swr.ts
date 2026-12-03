import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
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

export function getPostGetDeploymentsKey() {
  return ['GetDeployments', '/GetDeployments', 'POST'] as const
}

export function usePostGetDeployments<
  TError = Exclude<Awaited<ReturnType<typeof client.GetDeployments.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.GetDeployments.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.GetDeployments.post>[0]
      options?: Parameters<typeof client.GetDeployments.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGetDeploymentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.GetDeployments.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.GetDeployments.post>[0]
        options?: Parameters<typeof client.GetDeployments.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.GetDeployments.post>[0]
            options?: Parameters<typeof client.GetDeployments.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.GetDeployments.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGetDeviceRegistrationKey() {
  return ['GetDeviceRegistration', '/GetDeviceRegistration', 'POST'] as const
}

export function usePostGetDeviceRegistration<
  TError = Exclude<Awaited<ReturnType<typeof client.GetDeviceRegistration.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.GetDeviceRegistration.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.GetDeviceRegistration.post>[0]
      options?: Parameters<typeof client.GetDeviceRegistration.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGetDeviceRegistrationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.GetDeviceRegistration.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.GetDeviceRegistration.post>[0]
        options?: Parameters<typeof client.GetDeviceRegistration.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.GetDeviceRegistration.post>[0]
            options?: Parameters<typeof client.GetDeviceRegistration.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.GetDeviceRegistration.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSendHeartbeatKey() {
  return ['SendHeartbeat', '/SendHeartbeat', 'POST'] as const
}

export function usePostSendHeartbeat<
  TError = Exclude<Awaited<ReturnType<typeof client.SendHeartbeat.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.SendHeartbeat.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.SendHeartbeat.post>[0]
      options?: Parameters<typeof client.SendHeartbeat.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSendHeartbeatKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.SendHeartbeat.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.SendHeartbeat.post>[0]
        options?: Parameters<typeof client.SendHeartbeat.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.SendHeartbeat.post>[0]
            options?: Parameters<typeof client.SendHeartbeat.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.SendHeartbeat.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
