import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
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

export function getPostAcceptDisputeKey() {
  return ['acceptDispute', '/acceptDispute', 'POST'] as const
}

export function usePostAcceptDispute<
  TError = Exclude<Awaited<ReturnType<typeof client.acceptDispute.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.acceptDispute.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.acceptDispute.post>[0]
      options?: Parameters<typeof client.acceptDispute.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAcceptDisputeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.acceptDispute.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.acceptDispute.post>[0]
        options?: Parameters<typeof client.acceptDispute.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.acceptDispute.post>[0]
            options?: Parameters<typeof client.acceptDispute.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.acceptDispute.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDefendDisputeKey() {
  return ['defendDispute', '/defendDispute', 'POST'] as const
}

export function usePostDefendDispute<
  TError = Exclude<Awaited<ReturnType<typeof client.defendDispute.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.defendDispute.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.defendDispute.post>[0]
      options?: Parameters<typeof client.defendDispute.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDefendDisputeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.defendDispute.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.defendDispute.post>[0]
        options?: Parameters<typeof client.defendDispute.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.defendDispute.post>[0]
            options?: Parameters<typeof client.defendDispute.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.defendDispute.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDeleteDisputeDefenseDocumentKey() {
  return ['deleteDisputeDefenseDocument', '/deleteDisputeDefenseDocument', 'POST'] as const
}

export function usePostDeleteDisputeDefenseDocument<
  TError = Exclude<
    Awaited<ReturnType<typeof client.deleteDisputeDefenseDocument.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.deleteDisputeDefenseDocument.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.deleteDisputeDefenseDocument.post>[0]
      options?: Parameters<typeof client.deleteDisputeDefenseDocument.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDeleteDisputeDefenseDocumentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.deleteDisputeDefenseDocument.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.deleteDisputeDefenseDocument.post>[0]
        options?: Parameters<typeof client.deleteDisputeDefenseDocument.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.deleteDisputeDefenseDocument.post>[0]
            options?: Parameters<typeof client.deleteDisputeDefenseDocument.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.deleteDisputeDefenseDocument.post(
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

export function getPostRetrieveApplicableDefenseReasonsKey() {
  return ['retrieveApplicableDefenseReasons', '/retrieveApplicableDefenseReasons', 'POST'] as const
}

export function usePostRetrieveApplicableDefenseReasons<
  TError = Exclude<
    Awaited<ReturnType<typeof client.retrieveApplicableDefenseReasons.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.retrieveApplicableDefenseReasons.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.retrieveApplicableDefenseReasons.post>[0]
      options?: Parameters<typeof client.retrieveApplicableDefenseReasons.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRetrieveApplicableDefenseReasonsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.retrieveApplicableDefenseReasons.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.retrieveApplicableDefenseReasons.post>[0]
        options?: Parameters<typeof client.retrieveApplicableDefenseReasons.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.retrieveApplicableDefenseReasons.post>[0]
            options?: Parameters<typeof client.retrieveApplicableDefenseReasons.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.retrieveApplicableDefenseReasons.post(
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

export function getPostSupplyDefenseDocumentKey() {
  return ['supplyDefenseDocument', '/supplyDefenseDocument', 'POST'] as const
}

export function usePostSupplyDefenseDocument<
  TError = Exclude<Awaited<ReturnType<typeof client.supplyDefenseDocument.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.supplyDefenseDocument.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.supplyDefenseDocument.post>[0]
      options?: Parameters<typeof client.supplyDefenseDocument.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSupplyDefenseDocumentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.supplyDefenseDocument.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.supplyDefenseDocument.post>[0]
        options?: Parameters<typeof client.supplyDefenseDocument.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.supplyDefenseDocument.post>[0]
            options?: Parameters<typeof client.supplyDefenseDocument.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.supplyDefenseDocument.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
