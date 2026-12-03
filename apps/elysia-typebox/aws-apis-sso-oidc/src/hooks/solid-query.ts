import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getClientKey() {
  return ['client'] as const
}

export function getDeviceAuthorizationKey() {
  return ['device_authorization'] as const
}

export function getTokenKey() {
  return ['token'] as const
}

export function getPostTokenMutationKey() {
  return ['token', '/token', 'POST'] as const
}

export function getPostTokenMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.token.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.token.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.token.post>[0]
      options?: Parameters<typeof client.token.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.token.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostToken<
  TError = Exclude<Awaited<ReturnType<typeof client.token.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.token.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.token.post>[0]
            options?: Parameters<typeof client.token.post>[1]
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
    const mutationDefaults = getPostTokenMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostClientRegisterMutationKey() {
  return ['client', '/client/register', 'POST'] as const
}

export function getPostClientRegisterMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.client.register.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.client.register.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.client.register.post>[0]
      options?: Parameters<typeof client.client.register.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostClientRegisterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.client.register.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostClientRegister<
  TError = Exclude<Awaited<ReturnType<typeof client.client.register.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.client.register.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.client.register.post>[0]
            options?: Parameters<typeof client.client.register.post>[1]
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
    const mutationDefaults = getPostClientRegisterMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDeviceAuthorizationMutationKey() {
  return ['device_authorization', '/device_authorization', 'POST'] as const
}

export function getPostDeviceAuthorizationMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.device_authorization.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.device_authorization.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.device_authorization.post>[0]
      options?: Parameters<typeof client.device_authorization.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDeviceAuthorizationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.device_authorization.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDeviceAuthorization<
  TError = Exclude<Awaited<ReturnType<typeof client.device_authorization.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.device_authorization.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.device_authorization.post>[0]
            options?: Parameters<typeof client.device_authorization.post>[1]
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
    const mutationDefaults = getPostDeviceAuthorizationMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
