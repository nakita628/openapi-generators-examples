import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getAcceptDisputeKey() {
  return ['acceptDispute'] as const
}

export function getDefendDisputeKey() {
  return ['defendDispute'] as const
}

export function getDeleteDisputeDefenseDocumentKey() {
  return ['deleteDisputeDefenseDocument'] as const
}

export function getRetrieveApplicableDefenseReasonsKey() {
  return ['retrieveApplicableDefenseReasons'] as const
}

export function getSupplyDefenseDocumentKey() {
  return ['supplyDefenseDocument'] as const
}

export function getPostAcceptDisputeMutationKey() {
  return ['acceptDispute', '/acceptDispute', 'POST'] as const
}

export function getPostAcceptDisputeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.acceptDispute.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.acceptDispute.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.acceptDispute.post>[0]
      options?: Parameters<typeof client.acceptDispute.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAcceptDisputeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.acceptDispute.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAcceptDispute<
  TError = Exclude<Awaited<ReturnType<typeof client.acceptDispute.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.acceptDispute.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.acceptDispute.post>[0]
            options?: Parameters<typeof client.acceptDispute.post>[1]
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
    const mutationDefaults = getPostAcceptDisputeMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDefendDisputeMutationKey() {
  return ['defendDispute', '/defendDispute', 'POST'] as const
}

export function getPostDefendDisputeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.defendDispute.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.defendDispute.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.defendDispute.post>[0]
      options?: Parameters<typeof client.defendDispute.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDefendDisputeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.defendDispute.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDefendDispute<
  TError = Exclude<Awaited<ReturnType<typeof client.defendDispute.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.defendDispute.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.defendDispute.post>[0]
            options?: Parameters<typeof client.defendDispute.post>[1]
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
    const mutationDefaults = getPostDefendDisputeMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDeleteDisputeDefenseDocumentMutationKey() {
  return ['deleteDisputeDefenseDocument', '/deleteDisputeDefenseDocument', 'POST'] as const
}

export function getPostDeleteDisputeDefenseDocumentMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.deleteDisputeDefenseDocument.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.deleteDisputeDefenseDocument.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.deleteDisputeDefenseDocument.post>[0]
      options?: Parameters<typeof client.deleteDisputeDefenseDocument.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDeleteDisputeDefenseDocumentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.deleteDisputeDefenseDocument.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDeleteDisputeDefenseDocument<
  TError = Exclude<
    Awaited<ReturnType<typeof client.deleteDisputeDefenseDocument.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.deleteDisputeDefenseDocument.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.deleteDisputeDefenseDocument.post>[0]
            options?: Parameters<typeof client.deleteDisputeDefenseDocument.post>[1]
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
    const mutationDefaults = getPostDeleteDisputeDefenseDocumentMutationOptions<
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

export function getPostRetrieveApplicableDefenseReasonsMutationKey() {
  return ['retrieveApplicableDefenseReasons', '/retrieveApplicableDefenseReasons', 'POST'] as const
}

export function getPostRetrieveApplicableDefenseReasonsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.retrieveApplicableDefenseReasons.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.retrieveApplicableDefenseReasons.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.retrieveApplicableDefenseReasons.post>[0]
      options?: Parameters<typeof client.retrieveApplicableDefenseReasons.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRetrieveApplicableDefenseReasonsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.retrieveApplicableDefenseReasons.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRetrieveApplicableDefenseReasons<
  TError = Exclude<
    Awaited<ReturnType<typeof client.retrieveApplicableDefenseReasons.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.retrieveApplicableDefenseReasons.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.retrieveApplicableDefenseReasons.post>[0]
            options?: Parameters<typeof client.retrieveApplicableDefenseReasons.post>[1]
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
    const mutationDefaults = getPostRetrieveApplicableDefenseReasonsMutationOptions<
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

export function getPostSupplyDefenseDocumentMutationKey() {
  return ['supplyDefenseDocument', '/supplyDefenseDocument', 'POST'] as const
}

export function getPostSupplyDefenseDocumentMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.supplyDefenseDocument.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.supplyDefenseDocument.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.supplyDefenseDocument.post>[0]
      options?: Parameters<typeof client.supplyDefenseDocument.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSupplyDefenseDocumentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.supplyDefenseDocument.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSupplyDefenseDocument<
  TError = Exclude<Awaited<ReturnType<typeof client.supplyDefenseDocument.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.supplyDefenseDocument.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.supplyDefenseDocument.post>[0]
            options?: Parameters<typeof client.supplyDefenseDocument.post>[1]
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
    const mutationDefaults = getPostSupplyDefenseDocumentMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
