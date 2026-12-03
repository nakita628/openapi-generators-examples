import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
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

export function getPostAirtravelCoordinatesMutationKey() {
  return ['airtravelCoordinates', '/airtravelCoordinates', 'POST'] as const
}

export function getPostAirtravelCoordinatesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.airtravelCoordinates.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.airtravelCoordinates.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.airtravelCoordinates.post>[0]
      options: Parameters<typeof client.airtravelCoordinates.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAirtravelCoordinatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.airtravelCoordinates.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAirtravelCoordinates<
  TError = Exclude<Awaited<ReturnType<typeof client.airtravelCoordinates.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.airtravelCoordinates.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.airtravelCoordinates.post>[0]
            options: Parameters<typeof client.airtravelCoordinates.post>[1]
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
    const mutationDefaults = getPostAirtravelCoordinatesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchAirtravelCoordinatesConfirmCarbonOffsetMutationKey() {
  return ['airtravelCoordinates', '/airtravelCoordinates/confirmCarbonOffset', 'PATCH'] as const
}

export function getPatchAirtravelCoordinatesConfirmCarbonOffsetMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.airtravelCoordinates.confirmCarbonOffset.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.airtravelCoordinates.confirmCarbonOffset.patch>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.airtravelCoordinates.confirmCarbonOffset.patch>[0]
      options?: Parameters<typeof client.airtravelCoordinates.confirmCarbonOffset.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAirtravelCoordinatesConfirmCarbonOffsetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.airtravelCoordinates.confirmCarbonOffset.patch(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPatchAirtravelCoordinatesConfirmCarbonOffset<
  TError = Exclude<
    Awaited<ReturnType<typeof client.airtravelCoordinates.confirmCarbonOffset.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.airtravelCoordinates.confirmCarbonOffset.patch>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.airtravelCoordinates.confirmCarbonOffset.patch>[0]
            options?: Parameters<typeof client.airtravelCoordinates.confirmCarbonOffset.patch>[1]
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
    const mutationDefaults = getPatchAirtravelCoordinatesConfirmCarbonOffsetMutationOptions<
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

export function getPatchAirtravelCoordinatesConfirmPaymentMutationKey() {
  return ['airtravelCoordinates', '/airtravelCoordinates/confirmPayment', 'PATCH'] as const
}

export function getPatchAirtravelCoordinatesConfirmPaymentMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.airtravelCoordinates.confirmPayment.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.airtravelCoordinates.confirmPayment.patch>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.airtravelCoordinates.confirmPayment.patch>[0]
      options?: Parameters<typeof client.airtravelCoordinates.confirmPayment.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAirtravelCoordinatesConfirmPaymentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.airtravelCoordinates.confirmPayment.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchAirtravelCoordinatesConfirmPayment<
  TError = Exclude<
    Awaited<ReturnType<typeof client.airtravelCoordinates.confirmPayment.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.airtravelCoordinates.confirmPayment.patch>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.airtravelCoordinates.confirmPayment.patch>[0]
            options?: Parameters<typeof client.airtravelCoordinates.confirmPayment.patch>[1]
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
    const mutationDefaults = getPatchAirtravelCoordinatesConfirmPaymentMutationOptions<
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

export function getPatchAirtravelCoordinatesConfirmPlantingMutationKey() {
  return ['airtravelCoordinates', '/airtravelCoordinates/confirmPlanting', 'PATCH'] as const
}

export function getPatchAirtravelCoordinatesConfirmPlantingMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.airtravelCoordinates.confirmPlanting.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.airtravelCoordinates.confirmPlanting.patch>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.airtravelCoordinates.confirmPlanting.patch>[0]
      options?: Parameters<typeof client.airtravelCoordinates.confirmPlanting.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAirtravelCoordinatesConfirmPlantingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.airtravelCoordinates.confirmPlanting.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchAirtravelCoordinatesConfirmPlanting<
  TError = Exclude<
    Awaited<ReturnType<typeof client.airtravelCoordinates.confirmPlanting.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.airtravelCoordinates.confirmPlanting.patch>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.airtravelCoordinates.confirmPlanting.patch>[0]
            options?: Parameters<typeof client.airtravelCoordinates.confirmPlanting.patch>[1]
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
    const mutationDefaults = getPatchAirtravelCoordinatesConfirmPlantingMutationOptions<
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

export function getPatchAirtravelCoordinatesConfirmTransactionMutationKey() {
  return ['airtravelCoordinates', '/airtravelCoordinates/confirmTransaction', 'PATCH'] as const
}

export function getPatchAirtravelCoordinatesConfirmTransactionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.airtravelCoordinates.confirmTransaction.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.airtravelCoordinates.confirmTransaction.patch>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.airtravelCoordinates.confirmTransaction.patch>[0]
      options?: Parameters<typeof client.airtravelCoordinates.confirmTransaction.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAirtravelCoordinatesConfirmTransactionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.airtravelCoordinates.confirmTransaction.patch(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPatchAirtravelCoordinatesConfirmTransaction<
  TError = Exclude<
    Awaited<ReturnType<typeof client.airtravelCoordinates.confirmTransaction.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.airtravelCoordinates.confirmTransaction.patch>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.airtravelCoordinates.confirmTransaction.patch>[0]
            options?: Parameters<typeof client.airtravelCoordinates.confirmTransaction.patch>[1]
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
    const mutationDefaults = getPatchAirtravelCoordinatesConfirmTransactionMutationOptions<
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

export function getPostAirtravelMultilegMutationKey() {
  return ['airtravelMultileg', '/airtravelMultileg', 'POST'] as const
}

export function getPostAirtravelMultilegMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.airtravelMultileg.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.airtravelMultileg.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.airtravelMultileg.post>[0]
      options?: Parameters<typeof client.airtravelMultileg.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAirtravelMultilegMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.airtravelMultileg.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAirtravelMultileg<
  TError = Exclude<Awaited<ReturnType<typeof client.airtravelMultileg.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.airtravelMultileg.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.airtravelMultileg.post>[0]
            options?: Parameters<typeof client.airtravelMultileg.post>[1]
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
    const mutationDefaults = getPostAirtravelMultilegMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchAirtravelMultilegConfirmCarbonOffsetMutationKey() {
  return ['airtravelMultileg', '/airtravelMultileg/confirmCarbonOffset', 'PATCH'] as const
}

export function getPatchAirtravelMultilegConfirmCarbonOffsetMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.airtravelMultileg.confirmCarbonOffset.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.airtravelMultileg.confirmCarbonOffset.patch>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.airtravelMultileg.confirmCarbonOffset.patch>[0]
      options?: Parameters<typeof client.airtravelMultileg.confirmCarbonOffset.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAirtravelMultilegConfirmCarbonOffsetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.airtravelMultileg.confirmCarbonOffset.patch(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPatchAirtravelMultilegConfirmCarbonOffset<
  TError = Exclude<
    Awaited<ReturnType<typeof client.airtravelMultileg.confirmCarbonOffset.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.airtravelMultileg.confirmCarbonOffset.patch>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.airtravelMultileg.confirmCarbonOffset.patch>[0]
            options?: Parameters<typeof client.airtravelMultileg.confirmCarbonOffset.patch>[1]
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
    const mutationDefaults = getPatchAirtravelMultilegConfirmCarbonOffsetMutationOptions<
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

export function getPatchAirtravelMultilegConfirmPaymentMutationKey() {
  return ['airtravelMultileg', '/airtravelMultileg/confirmPayment', 'PATCH'] as const
}

export function getPatchAirtravelMultilegConfirmPaymentMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.airtravelMultileg.confirmPayment.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.airtravelMultileg.confirmPayment.patch>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.airtravelMultileg.confirmPayment.patch>[0]
      options?: Parameters<typeof client.airtravelMultileg.confirmPayment.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAirtravelMultilegConfirmPaymentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.airtravelMultileg.confirmPayment.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchAirtravelMultilegConfirmPayment<
  TError = Exclude<
    Awaited<ReturnType<typeof client.airtravelMultileg.confirmPayment.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.airtravelMultileg.confirmPayment.patch>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.airtravelMultileg.confirmPayment.patch>[0]
            options?: Parameters<typeof client.airtravelMultileg.confirmPayment.patch>[1]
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
    const mutationDefaults = getPatchAirtravelMultilegConfirmPaymentMutationOptions<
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

export function getPatchAirtravelMultilegConfirmPlantingMutationKey() {
  return ['airtravelMultileg', '/airtravelMultileg/confirmPlanting', 'PATCH'] as const
}

export function getPatchAirtravelMultilegConfirmPlantingMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.airtravelMultileg.confirmPlanting.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.airtravelMultileg.confirmPlanting.patch>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.airtravelMultileg.confirmPlanting.patch>[0]
      options?: Parameters<typeof client.airtravelMultileg.confirmPlanting.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAirtravelMultilegConfirmPlantingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.airtravelMultileg.confirmPlanting.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchAirtravelMultilegConfirmPlanting<
  TError = Exclude<
    Awaited<ReturnType<typeof client.airtravelMultileg.confirmPlanting.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.airtravelMultileg.confirmPlanting.patch>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.airtravelMultileg.confirmPlanting.patch>[0]
            options?: Parameters<typeof client.airtravelMultileg.confirmPlanting.patch>[1]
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
    const mutationDefaults = getPatchAirtravelMultilegConfirmPlantingMutationOptions<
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

export function getPatchAirtravelMultilegConfirmTransactionMutationKey() {
  return ['airtravelMultileg', '/airtravelMultileg/confirmTransaction', 'PATCH'] as const
}

export function getPatchAirtravelMultilegConfirmTransactionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.airtravelMultileg.confirmTransaction.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.airtravelMultileg.confirmTransaction.patch>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.airtravelMultileg.confirmTransaction.patch>[0]
      options?: Parameters<typeof client.airtravelMultileg.confirmTransaction.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAirtravelMultilegConfirmTransactionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.airtravelMultileg.confirmTransaction.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchAirtravelMultilegConfirmTransaction<
  TError = Exclude<
    Awaited<ReturnType<typeof client.airtravelMultileg.confirmTransaction.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.airtravelMultileg.confirmTransaction.patch>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.airtravelMultileg.confirmTransaction.patch>[0]
            options?: Parameters<typeof client.airtravelMultileg.confirmTransaction.patch>[1]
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
    const mutationDefaults = getPatchAirtravelMultilegConfirmTransactionMutationOptions<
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

export function getPostEcommerceDeliveryMutationKey() {
  return ['ecommerceDelivery', '/ecommerceDelivery', 'POST'] as const
}

export function getPostEcommerceDeliveryMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ecommerceDelivery.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ecommerceDelivery.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ecommerceDelivery.post>[0]
      options: Parameters<typeof client.ecommerceDelivery.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEcommerceDeliveryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ecommerceDelivery.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostEcommerceDelivery<
  TError = Exclude<Awaited<ReturnType<typeof client.ecommerceDelivery.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.ecommerceDelivery.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.ecommerceDelivery.post>[0]
            options: Parameters<typeof client.ecommerceDelivery.post>[1]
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
    const mutationDefaults = getPostEcommerceDeliveryMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchEcommerceDeliveryConfirmCarbonOffsetMutationKey() {
  return ['ecommerceDelivery', '/ecommerceDelivery/confirmCarbonOffset', 'PATCH'] as const
}

export function getPatchEcommerceDeliveryConfirmCarbonOffsetMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.ecommerceDelivery.confirmCarbonOffset.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.ecommerceDelivery.confirmCarbonOffset.patch>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.ecommerceDelivery.confirmCarbonOffset.patch>[0]
      options?: Parameters<typeof client.ecommerceDelivery.confirmCarbonOffset.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchEcommerceDeliveryConfirmCarbonOffsetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ecommerceDelivery.confirmCarbonOffset.patch(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPatchEcommerceDeliveryConfirmCarbonOffset<
  TError = Exclude<
    Awaited<ReturnType<typeof client.ecommerceDelivery.confirmCarbonOffset.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.ecommerceDelivery.confirmCarbonOffset.patch>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.ecommerceDelivery.confirmCarbonOffset.patch>[0]
            options?: Parameters<typeof client.ecommerceDelivery.confirmCarbonOffset.patch>[1]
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
    const mutationDefaults = getPatchEcommerceDeliveryConfirmCarbonOffsetMutationOptions<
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

export function getPatchEcommerceDeliveryConfirmPaymentMutationKey() {
  return ['ecommerceDelivery', '/ecommerceDelivery/confirmPayment', 'PATCH'] as const
}

export function getPatchEcommerceDeliveryConfirmPaymentMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.ecommerceDelivery.confirmPayment.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.ecommerceDelivery.confirmPayment.patch>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.ecommerceDelivery.confirmPayment.patch>[0]
      options?: Parameters<typeof client.ecommerceDelivery.confirmPayment.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchEcommerceDeliveryConfirmPaymentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ecommerceDelivery.confirmPayment.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchEcommerceDeliveryConfirmPayment<
  TError = Exclude<
    Awaited<ReturnType<typeof client.ecommerceDelivery.confirmPayment.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.ecommerceDelivery.confirmPayment.patch>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.ecommerceDelivery.confirmPayment.patch>[0]
            options?: Parameters<typeof client.ecommerceDelivery.confirmPayment.patch>[1]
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
    const mutationDefaults = getPatchEcommerceDeliveryConfirmPaymentMutationOptions<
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

export function getPatchEcommerceDeliveryConfirmPlantingMutationKey() {
  return ['ecommerceDelivery', '/ecommerceDelivery/confirmPlanting', 'PATCH'] as const
}

export function getPatchEcommerceDeliveryConfirmPlantingMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.ecommerceDelivery.confirmPlanting.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.ecommerceDelivery.confirmPlanting.patch>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.ecommerceDelivery.confirmPlanting.patch>[0]
      options?: Parameters<typeof client.ecommerceDelivery.confirmPlanting.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchEcommerceDeliveryConfirmPlantingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ecommerceDelivery.confirmPlanting.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchEcommerceDeliveryConfirmPlanting<
  TError = Exclude<
    Awaited<ReturnType<typeof client.ecommerceDelivery.confirmPlanting.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.ecommerceDelivery.confirmPlanting.patch>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.ecommerceDelivery.confirmPlanting.patch>[0]
            options?: Parameters<typeof client.ecommerceDelivery.confirmPlanting.patch>[1]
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
    const mutationDefaults = getPatchEcommerceDeliveryConfirmPlantingMutationOptions<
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

export function getPatchEcommerceDeliveryConfirmTransactionMutationKey() {
  return ['ecommerceDelivery', '/ecommerceDelivery/confirmTransaction', 'PATCH'] as const
}

export function getPatchEcommerceDeliveryConfirmTransactionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.ecommerceDelivery.confirmTransaction.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.ecommerceDelivery.confirmTransaction.patch>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.ecommerceDelivery.confirmTransaction.patch>[0]
      options?: Parameters<typeof client.ecommerceDelivery.confirmTransaction.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchEcommerceDeliveryConfirmTransactionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ecommerceDelivery.confirmTransaction.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchEcommerceDeliveryConfirmTransaction<
  TError = Exclude<
    Awaited<ReturnType<typeof client.ecommerceDelivery.confirmTransaction.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.ecommerceDelivery.confirmTransaction.patch>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.ecommerceDelivery.confirmTransaction.patch>[0]
            options?: Parameters<typeof client.ecommerceDelivery.confirmTransaction.patch>[1]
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
    const mutationDefaults = getPatchEcommerceDeliveryConfirmTransactionMutationOptions<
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

export function getPostRequestApiKeyMutationKey() {
  return ['requestApiKey', '/requestApiKey', 'POST'] as const
}

export function getPostRequestApiKeyMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.requestApiKey.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.requestApiKey.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.requestApiKey.post>[0]
      options?: Parameters<typeof client.requestApiKey.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRequestApiKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.requestApiKey.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRequestApiKey<
  TError = Exclude<Awaited<ReturnType<typeof client.requestApiKey.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.requestApiKey.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.requestApiKey.post>[0]
            options?: Parameters<typeof client.requestApiKey.post>[1]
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
    const mutationDefaults = getPostRequestApiKeyMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostRoadDistanceMutationKey() {
  return ['roadDistance', '/roadDistance', 'POST'] as const
}

export function getPostRoadDistanceMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.roadDistance.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.roadDistance.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.roadDistance.post>[0]
      options?: Parameters<typeof client.roadDistance.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRoadDistanceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.roadDistance.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRoadDistance<
  TError = Exclude<Awaited<ReturnType<typeof client.roadDistance.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.roadDistance.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.roadDistance.post>[0]
            options?: Parameters<typeof client.roadDistance.post>[1]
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
    const mutationDefaults = getPostRoadDistanceMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchRoadDistanceConfirmCarbonOffsetMutationKey() {
  return ['roadDistance', '/roadDistance/confirmCarbonOffset', 'PATCH'] as const
}

export function getPatchRoadDistanceConfirmCarbonOffsetMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.roadDistance.confirmCarbonOffset.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.roadDistance.confirmCarbonOffset.patch>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.roadDistance.confirmCarbonOffset.patch>[0]
      options?: Parameters<typeof client.roadDistance.confirmCarbonOffset.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchRoadDistanceConfirmCarbonOffsetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.roadDistance.confirmCarbonOffset.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchRoadDistanceConfirmCarbonOffset<
  TError = Exclude<
    Awaited<ReturnType<typeof client.roadDistance.confirmCarbonOffset.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.roadDistance.confirmCarbonOffset.patch>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.roadDistance.confirmCarbonOffset.patch>[0]
            options?: Parameters<typeof client.roadDistance.confirmCarbonOffset.patch>[1]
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
    const mutationDefaults = getPatchRoadDistanceConfirmCarbonOffsetMutationOptions<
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

export function getPatchRoadDistanceConfirmPaymentMutationKey() {
  return ['roadDistance', '/roadDistance/confirmPayment', 'PATCH'] as const
}

export function getPatchRoadDistanceConfirmPaymentMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.roadDistance.confirmPayment.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.roadDistance.confirmPayment.patch>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.roadDistance.confirmPayment.patch>[0]
      options?: Parameters<typeof client.roadDistance.confirmPayment.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchRoadDistanceConfirmPaymentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.roadDistance.confirmPayment.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchRoadDistanceConfirmPayment<
  TError = Exclude<
    Awaited<ReturnType<typeof client.roadDistance.confirmPayment.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.roadDistance.confirmPayment.patch>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.roadDistance.confirmPayment.patch>[0]
            options?: Parameters<typeof client.roadDistance.confirmPayment.patch>[1]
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
    const mutationDefaults = getPatchRoadDistanceConfirmPaymentMutationOptions<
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

export function getPatchRoadDistanceConfirmPlantingMutationKey() {
  return ['roadDistance', '/roadDistance/confirmPlanting', 'PATCH'] as const
}

export function getPatchRoadDistanceConfirmPlantingMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.roadDistance.confirmPlanting.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.roadDistance.confirmPlanting.patch>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.roadDistance.confirmPlanting.patch>[0]
      options?: Parameters<typeof client.roadDistance.confirmPlanting.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchRoadDistanceConfirmPlantingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.roadDistance.confirmPlanting.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchRoadDistanceConfirmPlanting<
  TError = Exclude<
    Awaited<ReturnType<typeof client.roadDistance.confirmPlanting.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.roadDistance.confirmPlanting.patch>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.roadDistance.confirmPlanting.patch>[0]
            options?: Parameters<typeof client.roadDistance.confirmPlanting.patch>[1]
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
    const mutationDefaults = getPatchRoadDistanceConfirmPlantingMutationOptions<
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

export function getPatchRoadDistanceConfirmTransactionMutationKey() {
  return ['roadDistance', '/roadDistance/confirmTransaction', 'PATCH'] as const
}

export function getPatchRoadDistanceConfirmTransactionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.roadDistance.confirmTransaction.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.roadDistance.confirmTransaction.patch>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.roadDistance.confirmTransaction.patch>[0]
      options?: Parameters<typeof client.roadDistance.confirmTransaction.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchRoadDistanceConfirmTransactionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.roadDistance.confirmTransaction.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchRoadDistanceConfirmTransaction<
  TError = Exclude<
    Awaited<ReturnType<typeof client.roadDistance.confirmTransaction.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.roadDistance.confirmTransaction.patch>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.roadDistance.confirmTransaction.patch>[0]
            options?: Parameters<typeof client.roadDistance.confirmTransaction.patch>[1]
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
    const mutationDefaults = getPatchRoadDistanceConfirmTransactionMutationOptions<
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

export function getPostUrbanDeliveryMutationKey() {
  return ['urbanDelivery', '/urbanDelivery', 'POST'] as const
}

export function getPostUrbanDeliveryMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.urbanDelivery.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.urbanDelivery.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.urbanDelivery.post>[0]
      options?: Parameters<typeof client.urbanDelivery.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUrbanDeliveryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.urbanDelivery.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUrbanDelivery<
  TError = Exclude<Awaited<ReturnType<typeof client.urbanDelivery.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.urbanDelivery.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.urbanDelivery.post>[0]
            options?: Parameters<typeof client.urbanDelivery.post>[1]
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
    const mutationDefaults = getPostUrbanDeliveryMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchUrbanDeliveryConfirmCarbonOffsetMutationKey() {
  return ['urbanDelivery', '/urbanDelivery/confirmCarbonOffset', 'PATCH'] as const
}

export function getPatchUrbanDeliveryConfirmCarbonOffsetMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.urbanDelivery.confirmCarbonOffset.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.urbanDelivery.confirmCarbonOffset.patch>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.urbanDelivery.confirmCarbonOffset.patch>[0]
      options?: Parameters<typeof client.urbanDelivery.confirmCarbonOffset.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchUrbanDeliveryConfirmCarbonOffsetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.urbanDelivery.confirmCarbonOffset.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchUrbanDeliveryConfirmCarbonOffset<
  TError = Exclude<
    Awaited<ReturnType<typeof client.urbanDelivery.confirmCarbonOffset.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.urbanDelivery.confirmCarbonOffset.patch>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.urbanDelivery.confirmCarbonOffset.patch>[0]
            options?: Parameters<typeof client.urbanDelivery.confirmCarbonOffset.patch>[1]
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
    const mutationDefaults = getPatchUrbanDeliveryConfirmCarbonOffsetMutationOptions<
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

export function getPatchUrbanDeliveryConfirmPaymentMutationKey() {
  return ['urbanDelivery', '/urbanDelivery/confirmPayment', 'PATCH'] as const
}

export function getPatchUrbanDeliveryConfirmPaymentMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.urbanDelivery.confirmPayment.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.urbanDelivery.confirmPayment.patch>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.urbanDelivery.confirmPayment.patch>[0]
      options?: Parameters<typeof client.urbanDelivery.confirmPayment.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchUrbanDeliveryConfirmPaymentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.urbanDelivery.confirmPayment.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchUrbanDeliveryConfirmPayment<
  TError = Exclude<
    Awaited<ReturnType<typeof client.urbanDelivery.confirmPayment.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.urbanDelivery.confirmPayment.patch>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.urbanDelivery.confirmPayment.patch>[0]
            options?: Parameters<typeof client.urbanDelivery.confirmPayment.patch>[1]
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
    const mutationDefaults = getPatchUrbanDeliveryConfirmPaymentMutationOptions<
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

export function getPatchUrbanDeliveryConfirmPlantingMutationKey() {
  return ['urbanDelivery', '/urbanDelivery/confirmPlanting', 'PATCH'] as const
}

export function getPatchUrbanDeliveryConfirmPlantingMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.urbanDelivery.confirmPlanting.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.urbanDelivery.confirmPlanting.patch>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.urbanDelivery.confirmPlanting.patch>[0]
      options?: Parameters<typeof client.urbanDelivery.confirmPlanting.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchUrbanDeliveryConfirmPlantingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.urbanDelivery.confirmPlanting.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchUrbanDeliveryConfirmPlanting<
  TError = Exclude<
    Awaited<ReturnType<typeof client.urbanDelivery.confirmPlanting.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.urbanDelivery.confirmPlanting.patch>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.urbanDelivery.confirmPlanting.patch>[0]
            options?: Parameters<typeof client.urbanDelivery.confirmPlanting.patch>[1]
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
    const mutationDefaults = getPatchUrbanDeliveryConfirmPlantingMutationOptions<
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

export function getPatchUrbanDeliveryConfirmTransactionMutationKey() {
  return ['urbanDelivery', '/urbanDelivery/confirmTransaction', 'PATCH'] as const
}

export function getPatchUrbanDeliveryConfirmTransactionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.urbanDelivery.confirmTransaction.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.urbanDelivery.confirmTransaction.patch>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.urbanDelivery.confirmTransaction.patch>[0]
      options?: Parameters<typeof client.urbanDelivery.confirmTransaction.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchUrbanDeliveryConfirmTransactionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.urbanDelivery.confirmTransaction.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchUrbanDeliveryConfirmTransaction<
  TError = Exclude<
    Awaited<ReturnType<typeof client.urbanDelivery.confirmTransaction.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.urbanDelivery.confirmTransaction.patch>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.urbanDelivery.confirmTransaction.patch>[0]
            options?: Parameters<typeof client.urbanDelivery.confirmTransaction.patch>[1]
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
    const mutationDefaults = getPatchUrbanDeliveryConfirmTransactionMutationOptions<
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
