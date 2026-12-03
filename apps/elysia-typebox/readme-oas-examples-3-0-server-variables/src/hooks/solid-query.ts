import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getComboKey() {
  return ['combo'] as const
}

export function getGlobalKey() {
  return ['global'] as const
}

export function getOperationKey() {
  return ['operation'] as const
}

export function getPathKey() {
  return ['path'] as const
}

export function getPostGlobalMutationKey() {
  return ['global', '/global', 'POST'] as const
}

export function getPostGlobalMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.global.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.global.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.global.post>[0]
      options?: Parameters<typeof client.global.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGlobalMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.global.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGlobal<
  TError = Exclude<Awaited<ReturnType<typeof client.global.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.global.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.global.post>[0]
            options?: Parameters<typeof client.global.post>[1]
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
    const mutationDefaults = getPostGlobalMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostOperationMutationKey() {
  return ['operation', '/operation', 'POST'] as const
}

export function getPostOperationMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.operation.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.operation.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.operation.post>[0]
      options?: Parameters<typeof client.operation.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOperationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.operation.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOperation<
  TError = Exclude<Awaited<ReturnType<typeof client.operation.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.operation.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.operation.post>[0]
            options?: Parameters<typeof client.operation.post>[1]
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
    const mutationDefaults = getPostOperationMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutPathMutationKey() {
  return ['path', '/path', 'PUT'] as const
}

export function getPutPathMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.path.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.path.put>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.path.put>[0]
      options?: Parameters<typeof client.path.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutPathMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.path.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutPath<
  TError = Exclude<Awaited<ReturnType<typeof client.path.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.path.put>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.path.put>[0]
            options?: Parameters<typeof client.path.put>[1]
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
    const mutationDefaults = getPutPathMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutComboMutationKey() {
  return ['combo', '/combo', 'PUT'] as const
}

export function getPutComboMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.combo.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.combo.put>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.combo.put>[0]
      options?: Parameters<typeof client.combo.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutComboMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.combo.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutCombo<
  TError = Exclude<Awaited<ReturnType<typeof client.combo.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.combo.put>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.combo.put>[0]
            options?: Parameters<typeof client.combo.put>[1]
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
    const mutationDefaults = getPutComboMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
