import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getAssignTerminalsKey() {
  return ['assignTerminals'] as const
}

export function getFindTerminalKey() {
  return ['findTerminal'] as const
}

export function getGetStoresUnderAccountKey() {
  return ['getStoresUnderAccount'] as const
}

export function getGetTerminalDetailsKey() {
  return ['getTerminalDetails'] as const
}

export function getGetTerminalsUnderAccountKey() {
  return ['getTerminalsUnderAccount'] as const
}

export function getPostAssignTerminalsMutationKey() {
  return ['assignTerminals', '/assignTerminals', 'POST'] as const
}

export function getPostAssignTerminalsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.assignTerminals.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.assignTerminals.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.assignTerminals.post>[0]
      options?: Parameters<typeof client.assignTerminals.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAssignTerminalsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.assignTerminals.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAssignTerminals<
  TError = Exclude<Awaited<ReturnType<typeof client.assignTerminals.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.assignTerminals.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.assignTerminals.post>[0]
            options?: Parameters<typeof client.assignTerminals.post>[1]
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
    const mutationDefaults = getPostAssignTerminalsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostFindTerminalMutationKey() {
  return ['findTerminal', '/findTerminal', 'POST'] as const
}

export function getPostFindTerminalMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.findTerminal.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.findTerminal.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.findTerminal.post>[0]
      options?: Parameters<typeof client.findTerminal.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFindTerminalMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.findTerminal.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostFindTerminal<
  TError = Exclude<Awaited<ReturnType<typeof client.findTerminal.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.findTerminal.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.findTerminal.post>[0]
            options?: Parameters<typeof client.findTerminal.post>[1]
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
    const mutationDefaults = getPostFindTerminalMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostGetStoresUnderAccountMutationKey() {
  return ['getStoresUnderAccount', '/getStoresUnderAccount', 'POST'] as const
}

export function getPostGetStoresUnderAccountMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.getStoresUnderAccount.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.getStoresUnderAccount.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.getStoresUnderAccount.post>[0]
      options?: Parameters<typeof client.getStoresUnderAccount.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGetStoresUnderAccountMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.getStoresUnderAccount.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGetStoresUnderAccount<
  TError = Exclude<Awaited<ReturnType<typeof client.getStoresUnderAccount.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.getStoresUnderAccount.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.getStoresUnderAccount.post>[0]
            options?: Parameters<typeof client.getStoresUnderAccount.post>[1]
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
    const mutationDefaults = getPostGetStoresUnderAccountMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostGetTerminalDetailsMutationKey() {
  return ['getTerminalDetails', '/getTerminalDetails', 'POST'] as const
}

export function getPostGetTerminalDetailsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.getTerminalDetails.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.getTerminalDetails.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.getTerminalDetails.post>[0]
      options?: Parameters<typeof client.getTerminalDetails.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGetTerminalDetailsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.getTerminalDetails.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGetTerminalDetails<
  TError = Exclude<Awaited<ReturnType<typeof client.getTerminalDetails.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.getTerminalDetails.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.getTerminalDetails.post>[0]
            options?: Parameters<typeof client.getTerminalDetails.post>[1]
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
    const mutationDefaults = getPostGetTerminalDetailsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostGetTerminalsUnderAccountMutationKey() {
  return ['getTerminalsUnderAccount', '/getTerminalsUnderAccount', 'POST'] as const
}

export function getPostGetTerminalsUnderAccountMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.getTerminalsUnderAccount.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.getTerminalsUnderAccount.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.getTerminalsUnderAccount.post>[0]
      options?: Parameters<typeof client.getTerminalsUnderAccount.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGetTerminalsUnderAccountMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.getTerminalsUnderAccount.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGetTerminalsUnderAccount<
  TError = Exclude<Awaited<ReturnType<typeof client.getTerminalsUnderAccount.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.getTerminalsUnderAccount.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.getTerminalsUnderAccount.post>[0]
            options?: Parameters<typeof client.getTerminalsUnderAccount.post>[1]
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
    const mutationDefaults = getPostGetTerminalsUnderAccountMutationOptions<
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
