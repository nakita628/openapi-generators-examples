import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getAirtravelCoordinatesKey() {
  return ['airtravelCoordinates'] as const
}

export function getAirtravelMultilegKey() {
  return ['airtravelMultileg'] as const
}

export function getEcommerceDeliveryKey() {
  return ['ecommerceDelivery'] as const
}

export function getRequestApiKeyKey() {
  return ['requestApiKey'] as const
}

export function getRoadDistanceKey() {
  return ['roadDistance'] as const
}

export function getUrbanDeliveryKey() {
  return ['urbanDelivery'] as const
}

export function getPostAirtravelCoordinatesKey() {
  return ['airtravelCoordinates', '/airtravelCoordinates', 'POST'] as const
}

export function usePostAirtravelCoordinates<
  TError = Exclude<Awaited<ReturnType<typeof client.airtravelCoordinates.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.airtravelCoordinates.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.airtravelCoordinates.post>[0]
      options: Parameters<typeof client.airtravelCoordinates.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAirtravelCoordinatesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.airtravelCoordinates.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.airtravelCoordinates.post>[0]
        options: Parameters<typeof client.airtravelCoordinates.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.airtravelCoordinates.post>[0]
            options: Parameters<typeof client.airtravelCoordinates.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.airtravelCoordinates.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchAirtravelCoordinatesConfirmCarbonOffsetKey() {
  return ['airtravelCoordinates', '/airtravelCoordinates/confirmCarbonOffset', 'PATCH'] as const
}

export function usePatchAirtravelCoordinatesConfirmCarbonOffset<
  TError = Exclude<
    Awaited<ReturnType<typeof client.airtravelCoordinates.confirmCarbonOffset.patch>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.airtravelCoordinates.confirmCarbonOffset.patch>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.airtravelCoordinates.confirmCarbonOffset.patch>[0]
      options?: Parameters<typeof client.airtravelCoordinates.confirmCarbonOffset.patch>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchAirtravelCoordinatesConfirmCarbonOffsetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.airtravelCoordinates.confirmCarbonOffset.patch>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.airtravelCoordinates.confirmCarbonOffset.patch>[0]
        options?: Parameters<typeof client.airtravelCoordinates.confirmCarbonOffset.patch>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.airtravelCoordinates.confirmCarbonOffset.patch>[0]
            options?: Parameters<typeof client.airtravelCoordinates.confirmCarbonOffset.patch>[1]
          }
        },
      ) => {
        const { data, error } = await client.airtravelCoordinates.confirmCarbonOffset.patch(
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

export function getPatchAirtravelCoordinatesConfirmPaymentKey() {
  return ['airtravelCoordinates', '/airtravelCoordinates/confirmPayment', 'PATCH'] as const
}

export function usePatchAirtravelCoordinatesConfirmPayment<
  TError = Exclude<
    Awaited<ReturnType<typeof client.airtravelCoordinates.confirmPayment.patch>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.airtravelCoordinates.confirmPayment.patch>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.airtravelCoordinates.confirmPayment.patch>[0]
      options?: Parameters<typeof client.airtravelCoordinates.confirmPayment.patch>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchAirtravelCoordinatesConfirmPaymentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.airtravelCoordinates.confirmPayment.patch>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.airtravelCoordinates.confirmPayment.patch>[0]
        options?: Parameters<typeof client.airtravelCoordinates.confirmPayment.patch>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.airtravelCoordinates.confirmPayment.patch>[0]
            options?: Parameters<typeof client.airtravelCoordinates.confirmPayment.patch>[1]
          }
        },
      ) => {
        const { data, error } = await client.airtravelCoordinates.confirmPayment.patch(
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

export function getPatchAirtravelCoordinatesConfirmPlantingKey() {
  return ['airtravelCoordinates', '/airtravelCoordinates/confirmPlanting', 'PATCH'] as const
}

export function usePatchAirtravelCoordinatesConfirmPlanting<
  TError = Exclude<
    Awaited<ReturnType<typeof client.airtravelCoordinates.confirmPlanting.patch>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.airtravelCoordinates.confirmPlanting.patch>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.airtravelCoordinates.confirmPlanting.patch>[0]
      options?: Parameters<typeof client.airtravelCoordinates.confirmPlanting.patch>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchAirtravelCoordinatesConfirmPlantingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.airtravelCoordinates.confirmPlanting.patch>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.airtravelCoordinates.confirmPlanting.patch>[0]
        options?: Parameters<typeof client.airtravelCoordinates.confirmPlanting.patch>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.airtravelCoordinates.confirmPlanting.patch>[0]
            options?: Parameters<typeof client.airtravelCoordinates.confirmPlanting.patch>[1]
          }
        },
      ) => {
        const { data, error } = await client.airtravelCoordinates.confirmPlanting.patch(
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

export function getPatchAirtravelCoordinatesConfirmTransactionKey() {
  return ['airtravelCoordinates', '/airtravelCoordinates/confirmTransaction', 'PATCH'] as const
}

export function usePatchAirtravelCoordinatesConfirmTransaction<
  TError = Exclude<
    Awaited<ReturnType<typeof client.airtravelCoordinates.confirmTransaction.patch>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.airtravelCoordinates.confirmTransaction.patch>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.airtravelCoordinates.confirmTransaction.patch>[0]
      options?: Parameters<typeof client.airtravelCoordinates.confirmTransaction.patch>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchAirtravelCoordinatesConfirmTransactionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.airtravelCoordinates.confirmTransaction.patch>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.airtravelCoordinates.confirmTransaction.patch>[0]
        options?: Parameters<typeof client.airtravelCoordinates.confirmTransaction.patch>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.airtravelCoordinates.confirmTransaction.patch>[0]
            options?: Parameters<typeof client.airtravelCoordinates.confirmTransaction.patch>[1]
          }
        },
      ) => {
        const { data, error } = await client.airtravelCoordinates.confirmTransaction.patch(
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

export function getPostAirtravelMultilegKey() {
  return ['airtravelMultileg', '/airtravelMultileg', 'POST'] as const
}

export function usePostAirtravelMultileg<
  TError = Exclude<Awaited<ReturnType<typeof client.airtravelMultileg.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.airtravelMultileg.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.airtravelMultileg.post>[0]
      options?: Parameters<typeof client.airtravelMultileg.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAirtravelMultilegKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.airtravelMultileg.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.airtravelMultileg.post>[0]
        options?: Parameters<typeof client.airtravelMultileg.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.airtravelMultileg.post>[0]
            options?: Parameters<typeof client.airtravelMultileg.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.airtravelMultileg.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchAirtravelMultilegConfirmCarbonOffsetKey() {
  return ['airtravelMultileg', '/airtravelMultileg/confirmCarbonOffset', 'PATCH'] as const
}

export function usePatchAirtravelMultilegConfirmCarbonOffset<
  TError = Exclude<
    Awaited<ReturnType<typeof client.airtravelMultileg.confirmCarbonOffset.patch>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.airtravelMultileg.confirmCarbonOffset.patch>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.airtravelMultileg.confirmCarbonOffset.patch>[0]
      options?: Parameters<typeof client.airtravelMultileg.confirmCarbonOffset.patch>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchAirtravelMultilegConfirmCarbonOffsetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.airtravelMultileg.confirmCarbonOffset.patch>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.airtravelMultileg.confirmCarbonOffset.patch>[0]
        options?: Parameters<typeof client.airtravelMultileg.confirmCarbonOffset.patch>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.airtravelMultileg.confirmCarbonOffset.patch>[0]
            options?: Parameters<typeof client.airtravelMultileg.confirmCarbonOffset.patch>[1]
          }
        },
      ) => {
        const { data, error } = await client.airtravelMultileg.confirmCarbonOffset.patch(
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

export function getPatchAirtravelMultilegConfirmPaymentKey() {
  return ['airtravelMultileg', '/airtravelMultileg/confirmPayment', 'PATCH'] as const
}

export function usePatchAirtravelMultilegConfirmPayment<
  TError = Exclude<
    Awaited<ReturnType<typeof client.airtravelMultileg.confirmPayment.patch>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.airtravelMultileg.confirmPayment.patch>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.airtravelMultileg.confirmPayment.patch>[0]
      options?: Parameters<typeof client.airtravelMultileg.confirmPayment.patch>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchAirtravelMultilegConfirmPaymentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.airtravelMultileg.confirmPayment.patch>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.airtravelMultileg.confirmPayment.patch>[0]
        options?: Parameters<typeof client.airtravelMultileg.confirmPayment.patch>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.airtravelMultileg.confirmPayment.patch>[0]
            options?: Parameters<typeof client.airtravelMultileg.confirmPayment.patch>[1]
          }
        },
      ) => {
        const { data, error } = await client.airtravelMultileg.confirmPayment.patch(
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

export function getPatchAirtravelMultilegConfirmPlantingKey() {
  return ['airtravelMultileg', '/airtravelMultileg/confirmPlanting', 'PATCH'] as const
}

export function usePatchAirtravelMultilegConfirmPlanting<
  TError = Exclude<
    Awaited<ReturnType<typeof client.airtravelMultileg.confirmPlanting.patch>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.airtravelMultileg.confirmPlanting.patch>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.airtravelMultileg.confirmPlanting.patch>[0]
      options?: Parameters<typeof client.airtravelMultileg.confirmPlanting.patch>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchAirtravelMultilegConfirmPlantingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.airtravelMultileg.confirmPlanting.patch>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.airtravelMultileg.confirmPlanting.patch>[0]
        options?: Parameters<typeof client.airtravelMultileg.confirmPlanting.patch>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.airtravelMultileg.confirmPlanting.patch>[0]
            options?: Parameters<typeof client.airtravelMultileg.confirmPlanting.patch>[1]
          }
        },
      ) => {
        const { data, error } = await client.airtravelMultileg.confirmPlanting.patch(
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

export function getPatchAirtravelMultilegConfirmTransactionKey() {
  return ['airtravelMultileg', '/airtravelMultileg/confirmTransaction', 'PATCH'] as const
}

export function usePatchAirtravelMultilegConfirmTransaction<
  TError = Exclude<
    Awaited<ReturnType<typeof client.airtravelMultileg.confirmTransaction.patch>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.airtravelMultileg.confirmTransaction.patch>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.airtravelMultileg.confirmTransaction.patch>[0]
      options?: Parameters<typeof client.airtravelMultileg.confirmTransaction.patch>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchAirtravelMultilegConfirmTransactionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.airtravelMultileg.confirmTransaction.patch>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.airtravelMultileg.confirmTransaction.patch>[0]
        options?: Parameters<typeof client.airtravelMultileg.confirmTransaction.patch>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.airtravelMultileg.confirmTransaction.patch>[0]
            options?: Parameters<typeof client.airtravelMultileg.confirmTransaction.patch>[1]
          }
        },
      ) => {
        const { data, error } = await client.airtravelMultileg.confirmTransaction.patch(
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

export function getPostEcommerceDeliveryKey() {
  return ['ecommerceDelivery', '/ecommerceDelivery', 'POST'] as const
}

export function usePostEcommerceDelivery<
  TError = Exclude<Awaited<ReturnType<typeof client.ecommerceDelivery.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.ecommerceDelivery.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ecommerceDelivery.post>[0]
      options: Parameters<typeof client.ecommerceDelivery.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEcommerceDeliveryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.ecommerceDelivery.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ecommerceDelivery.post>[0]
        options: Parameters<typeof client.ecommerceDelivery.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ecommerceDelivery.post>[0]
            options: Parameters<typeof client.ecommerceDelivery.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ecommerceDelivery.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchEcommerceDeliveryConfirmCarbonOffsetKey() {
  return ['ecommerceDelivery', '/ecommerceDelivery/confirmCarbonOffset', 'PATCH'] as const
}

export function usePatchEcommerceDeliveryConfirmCarbonOffset<
  TError = Exclude<
    Awaited<ReturnType<typeof client.ecommerceDelivery.confirmCarbonOffset.patch>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.ecommerceDelivery.confirmCarbonOffset.patch>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ecommerceDelivery.confirmCarbonOffset.patch>[0]
      options?: Parameters<typeof client.ecommerceDelivery.confirmCarbonOffset.patch>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchEcommerceDeliveryConfirmCarbonOffsetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.ecommerceDelivery.confirmCarbonOffset.patch>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ecommerceDelivery.confirmCarbonOffset.patch>[0]
        options?: Parameters<typeof client.ecommerceDelivery.confirmCarbonOffset.patch>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ecommerceDelivery.confirmCarbonOffset.patch>[0]
            options?: Parameters<typeof client.ecommerceDelivery.confirmCarbonOffset.patch>[1]
          }
        },
      ) => {
        const { data, error } = await client.ecommerceDelivery.confirmCarbonOffset.patch(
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

export function getPatchEcommerceDeliveryConfirmPaymentKey() {
  return ['ecommerceDelivery', '/ecommerceDelivery/confirmPayment', 'PATCH'] as const
}

export function usePatchEcommerceDeliveryConfirmPayment<
  TError = Exclude<
    Awaited<ReturnType<typeof client.ecommerceDelivery.confirmPayment.patch>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.ecommerceDelivery.confirmPayment.patch>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ecommerceDelivery.confirmPayment.patch>[0]
      options?: Parameters<typeof client.ecommerceDelivery.confirmPayment.patch>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchEcommerceDeliveryConfirmPaymentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.ecommerceDelivery.confirmPayment.patch>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ecommerceDelivery.confirmPayment.patch>[0]
        options?: Parameters<typeof client.ecommerceDelivery.confirmPayment.patch>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ecommerceDelivery.confirmPayment.patch>[0]
            options?: Parameters<typeof client.ecommerceDelivery.confirmPayment.patch>[1]
          }
        },
      ) => {
        const { data, error } = await client.ecommerceDelivery.confirmPayment.patch(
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

export function getPatchEcommerceDeliveryConfirmPlantingKey() {
  return ['ecommerceDelivery', '/ecommerceDelivery/confirmPlanting', 'PATCH'] as const
}

export function usePatchEcommerceDeliveryConfirmPlanting<
  TError = Exclude<
    Awaited<ReturnType<typeof client.ecommerceDelivery.confirmPlanting.patch>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.ecommerceDelivery.confirmPlanting.patch>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ecommerceDelivery.confirmPlanting.patch>[0]
      options?: Parameters<typeof client.ecommerceDelivery.confirmPlanting.patch>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchEcommerceDeliveryConfirmPlantingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.ecommerceDelivery.confirmPlanting.patch>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ecommerceDelivery.confirmPlanting.patch>[0]
        options?: Parameters<typeof client.ecommerceDelivery.confirmPlanting.patch>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ecommerceDelivery.confirmPlanting.patch>[0]
            options?: Parameters<typeof client.ecommerceDelivery.confirmPlanting.patch>[1]
          }
        },
      ) => {
        const { data, error } = await client.ecommerceDelivery.confirmPlanting.patch(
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

export function getPatchEcommerceDeliveryConfirmTransactionKey() {
  return ['ecommerceDelivery', '/ecommerceDelivery/confirmTransaction', 'PATCH'] as const
}

export function usePatchEcommerceDeliveryConfirmTransaction<
  TError = Exclude<
    Awaited<ReturnType<typeof client.ecommerceDelivery.confirmTransaction.patch>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.ecommerceDelivery.confirmTransaction.patch>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ecommerceDelivery.confirmTransaction.patch>[0]
      options?: Parameters<typeof client.ecommerceDelivery.confirmTransaction.patch>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchEcommerceDeliveryConfirmTransactionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.ecommerceDelivery.confirmTransaction.patch>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ecommerceDelivery.confirmTransaction.patch>[0]
        options?: Parameters<typeof client.ecommerceDelivery.confirmTransaction.patch>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ecommerceDelivery.confirmTransaction.patch>[0]
            options?: Parameters<typeof client.ecommerceDelivery.confirmTransaction.patch>[1]
          }
        },
      ) => {
        const { data, error } = await client.ecommerceDelivery.confirmTransaction.patch(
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

export function getPostRequestApiKeyKey() {
  return ['requestApiKey', '/requestApiKey', 'POST'] as const
}

export function usePostRequestApiKey<
  TError = Exclude<Awaited<ReturnType<typeof client.requestApiKey.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.requestApiKey.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.requestApiKey.post>[0]
      options?: Parameters<typeof client.requestApiKey.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRequestApiKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.requestApiKey.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.requestApiKey.post>[0]
        options?: Parameters<typeof client.requestApiKey.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.requestApiKey.post>[0]
            options?: Parameters<typeof client.requestApiKey.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.requestApiKey.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostRoadDistanceKey() {
  return ['roadDistance', '/roadDistance', 'POST'] as const
}

export function usePostRoadDistance<
  TError = Exclude<Awaited<ReturnType<typeof client.roadDistance.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.roadDistance.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.roadDistance.post>[0]
      options?: Parameters<typeof client.roadDistance.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRoadDistanceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.roadDistance.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.roadDistance.post>[0]
        options?: Parameters<typeof client.roadDistance.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.roadDistance.post>[0]
            options?: Parameters<typeof client.roadDistance.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.roadDistance.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchRoadDistanceConfirmCarbonOffsetKey() {
  return ['roadDistance', '/roadDistance/confirmCarbonOffset', 'PATCH'] as const
}

export function usePatchRoadDistanceConfirmCarbonOffset<
  TError = Exclude<
    Awaited<ReturnType<typeof client.roadDistance.confirmCarbonOffset.patch>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.roadDistance.confirmCarbonOffset.patch>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.roadDistance.confirmCarbonOffset.patch>[0]
      options?: Parameters<typeof client.roadDistance.confirmCarbonOffset.patch>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchRoadDistanceConfirmCarbonOffsetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.roadDistance.confirmCarbonOffset.patch>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.roadDistance.confirmCarbonOffset.patch>[0]
        options?: Parameters<typeof client.roadDistance.confirmCarbonOffset.patch>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.roadDistance.confirmCarbonOffset.patch>[0]
            options?: Parameters<typeof client.roadDistance.confirmCarbonOffset.patch>[1]
          }
        },
      ) => {
        const { data, error } = await client.roadDistance.confirmCarbonOffset.patch(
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

export function getPatchRoadDistanceConfirmPaymentKey() {
  return ['roadDistance', '/roadDistance/confirmPayment', 'PATCH'] as const
}

export function usePatchRoadDistanceConfirmPayment<
  TError = Exclude<
    Awaited<ReturnType<typeof client.roadDistance.confirmPayment.patch>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.roadDistance.confirmPayment.patch>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.roadDistance.confirmPayment.patch>[0]
      options?: Parameters<typeof client.roadDistance.confirmPayment.patch>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchRoadDistanceConfirmPaymentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.roadDistance.confirmPayment.patch>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.roadDistance.confirmPayment.patch>[0]
        options?: Parameters<typeof client.roadDistance.confirmPayment.patch>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.roadDistance.confirmPayment.patch>[0]
            options?: Parameters<typeof client.roadDistance.confirmPayment.patch>[1]
          }
        },
      ) => {
        const { data, error } = await client.roadDistance.confirmPayment.patch(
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

export function getPatchRoadDistanceConfirmPlantingKey() {
  return ['roadDistance', '/roadDistance/confirmPlanting', 'PATCH'] as const
}

export function usePatchRoadDistanceConfirmPlanting<
  TError = Exclude<
    Awaited<ReturnType<typeof client.roadDistance.confirmPlanting.patch>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.roadDistance.confirmPlanting.patch>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.roadDistance.confirmPlanting.patch>[0]
      options?: Parameters<typeof client.roadDistance.confirmPlanting.patch>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchRoadDistanceConfirmPlantingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.roadDistance.confirmPlanting.patch>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.roadDistance.confirmPlanting.patch>[0]
        options?: Parameters<typeof client.roadDistance.confirmPlanting.patch>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.roadDistance.confirmPlanting.patch>[0]
            options?: Parameters<typeof client.roadDistance.confirmPlanting.patch>[1]
          }
        },
      ) => {
        const { data, error } = await client.roadDistance.confirmPlanting.patch(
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

export function getPatchRoadDistanceConfirmTransactionKey() {
  return ['roadDistance', '/roadDistance/confirmTransaction', 'PATCH'] as const
}

export function usePatchRoadDistanceConfirmTransaction<
  TError = Exclude<
    Awaited<ReturnType<typeof client.roadDistance.confirmTransaction.patch>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.roadDistance.confirmTransaction.patch>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.roadDistance.confirmTransaction.patch>[0]
      options?: Parameters<typeof client.roadDistance.confirmTransaction.patch>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchRoadDistanceConfirmTransactionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.roadDistance.confirmTransaction.patch>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.roadDistance.confirmTransaction.patch>[0]
        options?: Parameters<typeof client.roadDistance.confirmTransaction.patch>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.roadDistance.confirmTransaction.patch>[0]
            options?: Parameters<typeof client.roadDistance.confirmTransaction.patch>[1]
          }
        },
      ) => {
        const { data, error } = await client.roadDistance.confirmTransaction.patch(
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

export function getPostUrbanDeliveryKey() {
  return ['urbanDelivery', '/urbanDelivery', 'POST'] as const
}

export function usePostUrbanDelivery<
  TError = Exclude<Awaited<ReturnType<typeof client.urbanDelivery.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.urbanDelivery.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.urbanDelivery.post>[0]
      options?: Parameters<typeof client.urbanDelivery.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUrbanDeliveryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.urbanDelivery.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.urbanDelivery.post>[0]
        options?: Parameters<typeof client.urbanDelivery.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.urbanDelivery.post>[0]
            options?: Parameters<typeof client.urbanDelivery.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.urbanDelivery.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchUrbanDeliveryConfirmCarbonOffsetKey() {
  return ['urbanDelivery', '/urbanDelivery/confirmCarbonOffset', 'PATCH'] as const
}

export function usePatchUrbanDeliveryConfirmCarbonOffset<
  TError = Exclude<
    Awaited<ReturnType<typeof client.urbanDelivery.confirmCarbonOffset.patch>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.urbanDelivery.confirmCarbonOffset.patch>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.urbanDelivery.confirmCarbonOffset.patch>[0]
      options?: Parameters<typeof client.urbanDelivery.confirmCarbonOffset.patch>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchUrbanDeliveryConfirmCarbonOffsetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.urbanDelivery.confirmCarbonOffset.patch>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.urbanDelivery.confirmCarbonOffset.patch>[0]
        options?: Parameters<typeof client.urbanDelivery.confirmCarbonOffset.patch>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.urbanDelivery.confirmCarbonOffset.patch>[0]
            options?: Parameters<typeof client.urbanDelivery.confirmCarbonOffset.patch>[1]
          }
        },
      ) => {
        const { data, error } = await client.urbanDelivery.confirmCarbonOffset.patch(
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

export function getPatchUrbanDeliveryConfirmPaymentKey() {
  return ['urbanDelivery', '/urbanDelivery/confirmPayment', 'PATCH'] as const
}

export function usePatchUrbanDeliveryConfirmPayment<
  TError = Exclude<
    Awaited<ReturnType<typeof client.urbanDelivery.confirmPayment.patch>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.urbanDelivery.confirmPayment.patch>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.urbanDelivery.confirmPayment.patch>[0]
      options?: Parameters<typeof client.urbanDelivery.confirmPayment.patch>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchUrbanDeliveryConfirmPaymentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.urbanDelivery.confirmPayment.patch>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.urbanDelivery.confirmPayment.patch>[0]
        options?: Parameters<typeof client.urbanDelivery.confirmPayment.patch>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.urbanDelivery.confirmPayment.patch>[0]
            options?: Parameters<typeof client.urbanDelivery.confirmPayment.patch>[1]
          }
        },
      ) => {
        const { data, error } = await client.urbanDelivery.confirmPayment.patch(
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

export function getPatchUrbanDeliveryConfirmPlantingKey() {
  return ['urbanDelivery', '/urbanDelivery/confirmPlanting', 'PATCH'] as const
}

export function usePatchUrbanDeliveryConfirmPlanting<
  TError = Exclude<
    Awaited<ReturnType<typeof client.urbanDelivery.confirmPlanting.patch>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.urbanDelivery.confirmPlanting.patch>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.urbanDelivery.confirmPlanting.patch>[0]
      options?: Parameters<typeof client.urbanDelivery.confirmPlanting.patch>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchUrbanDeliveryConfirmPlantingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.urbanDelivery.confirmPlanting.patch>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.urbanDelivery.confirmPlanting.patch>[0]
        options?: Parameters<typeof client.urbanDelivery.confirmPlanting.patch>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.urbanDelivery.confirmPlanting.patch>[0]
            options?: Parameters<typeof client.urbanDelivery.confirmPlanting.patch>[1]
          }
        },
      ) => {
        const { data, error } = await client.urbanDelivery.confirmPlanting.patch(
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

export function getPatchUrbanDeliveryConfirmTransactionKey() {
  return ['urbanDelivery', '/urbanDelivery/confirmTransaction', 'PATCH'] as const
}

export function usePatchUrbanDeliveryConfirmTransaction<
  TError = Exclude<
    Awaited<ReturnType<typeof client.urbanDelivery.confirmTransaction.patch>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.urbanDelivery.confirmTransaction.patch>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.urbanDelivery.confirmTransaction.patch>[0]
      options?: Parameters<typeof client.urbanDelivery.confirmTransaction.patch>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchUrbanDeliveryConfirmTransactionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.urbanDelivery.confirmTransaction.patch>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.urbanDelivery.confirmTransaction.patch>[0]
        options?: Parameters<typeof client.urbanDelivery.confirmTransaction.patch>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.urbanDelivery.confirmTransaction.patch>[0]
            options?: Parameters<typeof client.urbanDelivery.confirmTransaction.patch>[1]
          }
        },
      ) => {
        const { data, error } = await client.urbanDelivery.confirmTransaction.patch(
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
