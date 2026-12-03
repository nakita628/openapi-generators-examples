import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getV1Key() {
  return ['v1'] as const
}

export function getGetV1CustomerDisputesKey(
  options?: Parameters<typeof client.v1.customer.disputes.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/customer/disputes', keyArgs] as const
}

export function useGetV1CustomerDisputes<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.customer.disputes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.customer.disputes.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.customer.disputes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1CustomerDisputesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.customer.disputes.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.customer.disputes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1CustomerDisputes<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.customer.disputes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.customer.disputes.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.customer.disputes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1CustomerDisputesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.customer.disputes.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.customer.disputes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1CustomerDisputesIdKey(
  params: Parameters<typeof client.v1.customer.disputes>[0],
) {
  return ['v1', '/v1/customer/disputes/{id}', params] as const
}

export function useGetV1CustomerDisputesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.customer.disputes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.customer.disputes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.customer.disputes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.customer.disputes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1CustomerDisputesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.customer.disputes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.customer.disputes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1CustomerDisputesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.customer.disputes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.customer.disputes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.customer.disputes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.customer.disputes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1CustomerDisputesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.customer.disputes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.customer.disputes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchV1CustomerDisputesIdKey() {
  return ['v1', '/v1/customer/disputes/{id}', 'PATCH'] as const
}

export function usePatchV1CustomerDisputesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.customer.disputes>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.customer.disputes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.customer.disputes>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.customer.disputes>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.customer.disputes>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1CustomerDisputesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.customer.disputes>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.customer.disputes>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.customer.disputes>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.customer.disputes>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.customer.disputes>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.customer
          .disputes(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1CustomerDisputesIdProvideEvidenceKey() {
  return ['v1', '/v1/customer/disputes/{id}/provide-evidence', 'POST'] as const
}

export function usePostV1CustomerDisputesIdProvideEvidence<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.customer.disputes>['provide-evidence']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.customer.disputes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.customer.disputes>['provide-evidence']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.customer.disputes>['provide-evidence']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.customer.disputes>['provide-evidence']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1CustomerDisputesIdProvideEvidenceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.customer.disputes>['provide-evidence']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.customer.disputes>['provide-evidence']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.customer.disputes>['provide-evidence']['post']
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
              ReturnType<typeof client.v1.customer.disputes>['provide-evidence']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.customer.disputes>['provide-evidence']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.customer
          .disputes(params)
          ['provide-evidence'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1CustomerDisputesIdAppealKey() {
  return ['v1', '/v1/customer/disputes/{id}/appeal', 'POST'] as const
}

export function usePostV1CustomerDisputesIdAppeal<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.customer.disputes>['appeal']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.customer.disputes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.customer.disputes>['appeal']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.customer.disputes>['appeal']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.customer.disputes>['appeal']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1CustomerDisputesIdAppealKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.customer.disputes>['appeal']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.customer.disputes>['appeal']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.customer.disputes>['appeal']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.customer.disputes>['appeal']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.v1.customer.disputes>['appeal']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.customer
          .disputes(params)
          .appeal.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1CustomerDisputesIdAcceptClaimKey() {
  return ['v1', '/v1/customer/disputes/{id}/accept-claim', 'POST'] as const
}

export function usePostV1CustomerDisputesIdAcceptClaim<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.customer.disputes>['accept-claim']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.customer.disputes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.customer.disputes>['accept-claim']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.customer.disputes>['accept-claim']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.v1.customer.disputes>['accept-claim']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1CustomerDisputesIdAcceptClaimKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.customer.disputes>['accept-claim']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.customer.disputes>['accept-claim']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.v1.customer.disputes>['accept-claim']['post']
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
              ReturnType<typeof client.v1.customer.disputes>['accept-claim']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.customer.disputes>['accept-claim']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.customer
          .disputes(params)
          ['accept-claim'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1CustomerDisputesIdAdjudicateKey() {
  return ['v1', '/v1/customer/disputes/{id}/adjudicate', 'POST'] as const
}

export function usePostV1CustomerDisputesIdAdjudicate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.customer.disputes>['adjudicate']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.customer.disputes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.customer.disputes>['adjudicate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.customer.disputes>['adjudicate']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.v1.customer.disputes>['adjudicate']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1CustomerDisputesIdAdjudicateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.customer.disputes>['adjudicate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.customer.disputes>['adjudicate']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.v1.customer.disputes>['adjudicate']['post']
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
              ReturnType<typeof client.v1.customer.disputes>['adjudicate']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.customer.disputes>['adjudicate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.customer
          .disputes(params)
          .adjudicate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1CustomerDisputesIdRequireEvidenceKey() {
  return ['v1', '/v1/customer/disputes/{id}/require-evidence', 'POST'] as const
}

export function usePostV1CustomerDisputesIdRequireEvidence<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.customer.disputes>['require-evidence']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.customer.disputes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.customer.disputes>['require-evidence']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.customer.disputes>['require-evidence']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.customer.disputes>['require-evidence']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1CustomerDisputesIdRequireEvidenceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.customer.disputes>['require-evidence']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.customer.disputes>['require-evidence']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.customer.disputes>['require-evidence']['post']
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
              ReturnType<typeof client.v1.customer.disputes>['require-evidence']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.customer.disputes>['require-evidence']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.customer
          .disputes(params)
          ['require-evidence'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1CustomerDisputesIdEscalateKey() {
  return ['v1', '/v1/customer/disputes/{id}/escalate', 'POST'] as const
}

export function usePostV1CustomerDisputesIdEscalate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.customer.disputes>['escalate']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.customer.disputes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.customer.disputes>['escalate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.customer.disputes>['escalate']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.customer.disputes>['escalate']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1CustomerDisputesIdEscalateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.customer.disputes>['escalate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.customer.disputes>['escalate']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.customer.disputes>['escalate']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.customer.disputes>['escalate']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.v1.customer.disputes>['escalate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.customer
          .disputes(params)
          .escalate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1CustomerDisputesIdSendMessageKey() {
  return ['v1', '/v1/customer/disputes/{id}/send-message', 'POST'] as const
}

export function usePostV1CustomerDisputesIdSendMessage<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.customer.disputes>['send-message']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.customer.disputes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.customer.disputes>['send-message']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.customer.disputes>['send-message']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.v1.customer.disputes>['send-message']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1CustomerDisputesIdSendMessageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.customer.disputes>['send-message']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.customer.disputes>['send-message']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.v1.customer.disputes>['send-message']['post']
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
              ReturnType<typeof client.v1.customer.disputes>['send-message']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.customer.disputes>['send-message']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.customer
          .disputes(params)
          ['send-message'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1CustomerDisputesIdMakeOfferKey() {
  return ['v1', '/v1/customer/disputes/{id}/make-offer', 'POST'] as const
}

export function usePostV1CustomerDisputesIdMakeOffer<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.customer.disputes>['make-offer']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.customer.disputes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.customer.disputes>['make-offer']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.customer.disputes>['make-offer']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.v1.customer.disputes>['make-offer']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1CustomerDisputesIdMakeOfferKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.customer.disputes>['make-offer']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.customer.disputes>['make-offer']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.v1.customer.disputes>['make-offer']['post']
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
              ReturnType<typeof client.v1.customer.disputes>['make-offer']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.customer.disputes>['make-offer']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.customer
          .disputes(params)
          ['make-offer'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1CustomerDisputesIdAcceptOfferKey() {
  return ['v1', '/v1/customer/disputes/{id}/accept-offer', 'POST'] as const
}

export function usePostV1CustomerDisputesIdAcceptOffer<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.customer.disputes>['accept-offer']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.customer.disputes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.customer.disputes>['accept-offer']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.customer.disputes>['accept-offer']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.v1.customer.disputes>['accept-offer']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1CustomerDisputesIdAcceptOfferKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.customer.disputes>['accept-offer']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.customer.disputes>['accept-offer']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.v1.customer.disputes>['accept-offer']['post']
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
              ReturnType<typeof client.v1.customer.disputes>['accept-offer']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.customer.disputes>['accept-offer']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.customer
          .disputes(params)
          ['accept-offer'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1CustomerDisputesIdDenyOfferKey() {
  return ['v1', '/v1/customer/disputes/{id}/deny-offer', 'POST'] as const
}

export function usePostV1CustomerDisputesIdDenyOffer<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.customer.disputes>['deny-offer']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.customer.disputes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.customer.disputes>['deny-offer']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.customer.disputes>['deny-offer']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.v1.customer.disputes>['deny-offer']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1CustomerDisputesIdDenyOfferKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.customer.disputes>['deny-offer']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.customer.disputes>['deny-offer']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.v1.customer.disputes>['deny-offer']['post']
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
              ReturnType<typeof client.v1.customer.disputes>['deny-offer']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.customer.disputes>['deny-offer']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.customer
          .disputes(params)
          ['deny-offer'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1CustomerDisputesIdAcknowledgeReturnItemKey() {
  return ['v1', '/v1/customer/disputes/{id}/acknowledge-return-item', 'POST'] as const
}

export function usePostV1CustomerDisputesIdAcknowledgeReturnItem<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.customer.disputes>['acknowledge-return-item']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.customer.disputes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.customer.disputes>['acknowledge-return-item']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.customer.disputes>['acknowledge-return-item']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.customer.disputes>['acknowledge-return-item']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1CustomerDisputesIdAcknowledgeReturnItemKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.customer.disputes>['acknowledge-return-item']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.customer.disputes>['acknowledge-return-item']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.customer.disputes>['acknowledge-return-item']['post']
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
              ReturnType<typeof client.v1.customer.disputes>['acknowledge-return-item']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.customer.disputes>['acknowledge-return-item']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.customer
          .disputes(params)
          ['acknowledge-return-item'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1CustomerDisputesIdProvideSupportingInfoKey() {
  return ['v1', '/v1/customer/disputes/{id}/provide-supporting-info', 'POST'] as const
}

export function usePostV1CustomerDisputesIdProvideSupportingInfo<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.customer.disputes>['provide-supporting-info']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.customer.disputes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.customer.disputes>['provide-supporting-info']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.customer.disputes>['provide-supporting-info']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.customer.disputes>['provide-supporting-info']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1CustomerDisputesIdProvideSupportingInfoKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.customer.disputes>['provide-supporting-info']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.customer.disputes>['provide-supporting-info']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.customer.disputes>['provide-supporting-info']['post']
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
              ReturnType<typeof client.v1.customer.disputes>['provide-supporting-info']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.customer.disputes>['provide-supporting-info']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.customer
          .disputes(params)
          ['provide-supporting-info'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
