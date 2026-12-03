import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getAdjustAuthorisationKey() {
  return ['adjustAuthorisation'] as const
}

export function getAuthoriseKey() {
  return ['authorise'] as const
}

export function getAuthorise3dKey() {
  return ['authorise3d'] as const
}

export function getAuthorise3ds2Key() {
  return ['authorise3ds2'] as const
}

export function getCancelKey() {
  return ['cancel'] as const
}

export function getCancelOrRefundKey() {
  return ['cancelOrRefund'] as const
}

export function getCaptureKey() {
  return ['capture'] as const
}

export function getDonateKey() {
  return ['donate'] as const
}

export function getGetAuthenticationResultKey() {
  return ['getAuthenticationResult'] as const
}

export function getRefundKey() {
  return ['refund'] as const
}

export function getRetrieve3ds2ResultKey() {
  return ['retrieve3ds2Result'] as const
}

export function getTechnicalCancelKey() {
  return ['technicalCancel'] as const
}

export function getVoidPendingRefundKey() {
  return ['voidPendingRefund'] as const
}

export function getPostAdjustAuthorisationMutationKey() {
  return ['adjustAuthorisation', '/adjustAuthorisation', 'POST'] as const
}

export function getPostAdjustAuthorisationMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.adjustAuthorisation.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.adjustAuthorisation.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.adjustAuthorisation.post>[0]
      options?: Parameters<typeof client.adjustAuthorisation.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdjustAuthorisationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.adjustAuthorisation.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAdjustAuthorisation<
  TError = Exclude<Awaited<ReturnType<typeof client.adjustAuthorisation.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.adjustAuthorisation.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.adjustAuthorisation.post>[0]
            options?: Parameters<typeof client.adjustAuthorisation.post>[1]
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
    const mutationDefaults = getPostAdjustAuthorisationMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAuthoriseMutationKey() {
  return ['authorise', '/authorise', 'POST'] as const
}

export function getPostAuthoriseMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.authorise.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.authorise.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.authorise.post>[0]
      options?: Parameters<typeof client.authorise.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthoriseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.authorise.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAuthorise<
  TError = Exclude<Awaited<ReturnType<typeof client.authorise.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.authorise.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.authorise.post>[0]
            options?: Parameters<typeof client.authorise.post>[1]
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
    const mutationDefaults = getPostAuthoriseMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAuthorise3dMutationKey() {
  return ['authorise3d', '/authorise3d', 'POST'] as const
}

export function getPostAuthorise3dMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.authorise3d.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.authorise3d.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.authorise3d.post>[0]
      options?: Parameters<typeof client.authorise3d.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthorise3dMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.authorise3d.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAuthorise3d<
  TError = Exclude<Awaited<ReturnType<typeof client.authorise3d.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.authorise3d.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.authorise3d.post>[0]
            options?: Parameters<typeof client.authorise3d.post>[1]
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
    const mutationDefaults = getPostAuthorise3dMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAuthorise3ds2MutationKey() {
  return ['authorise3ds2', '/authorise3ds2', 'POST'] as const
}

export function getPostAuthorise3ds2MutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.authorise3ds2.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.authorise3ds2.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.authorise3ds2.post>[0]
      options?: Parameters<typeof client.authorise3ds2.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAuthorise3ds2MutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.authorise3ds2.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAuthorise3ds2<
  TError = Exclude<Awaited<ReturnType<typeof client.authorise3ds2.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.authorise3ds2.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.authorise3ds2.post>[0]
            options?: Parameters<typeof client.authorise3ds2.post>[1]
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
    const mutationDefaults = getPostAuthorise3ds2MutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostCancelMutationKey() {
  return ['cancel', '/cancel', 'POST'] as const
}

export function getPostCancelMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.cancel.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.cancel.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.cancel.post>[0]
      options?: Parameters<typeof client.cancel.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCancel<
  TError = Exclude<Awaited<ReturnType<typeof client.cancel.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.cancel.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.cancel.post>[0]
            options?: Parameters<typeof client.cancel.post>[1]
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
    const mutationDefaults = getPostCancelMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostCancelOrRefundMutationKey() {
  return ['cancelOrRefund', '/cancelOrRefund', 'POST'] as const
}

export function getPostCancelOrRefundMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.cancelOrRefund.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.cancelOrRefund.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.cancelOrRefund.post>[0]
      options?: Parameters<typeof client.cancelOrRefund.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCancelOrRefundMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cancelOrRefund.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCancelOrRefund<
  TError = Exclude<Awaited<ReturnType<typeof client.cancelOrRefund.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.cancelOrRefund.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.cancelOrRefund.post>[0]
            options?: Parameters<typeof client.cancelOrRefund.post>[1]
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
    const mutationDefaults = getPostCancelOrRefundMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostCaptureMutationKey() {
  return ['capture', '/capture', 'POST'] as const
}

export function getPostCaptureMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.capture.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.capture.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.capture.post>[0]
      options?: Parameters<typeof client.capture.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCaptureMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.capture.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCapture<
  TError = Exclude<Awaited<ReturnType<typeof client.capture.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.capture.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.capture.post>[0]
            options?: Parameters<typeof client.capture.post>[1]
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
    const mutationDefaults = getPostCaptureMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostDonateMutationKey() {
  return ['donate', '/donate', 'POST'] as const
}

export function getPostDonateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.donate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.donate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.donate.post>[0]
      options?: Parameters<typeof client.donate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDonateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.donate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDonate<
  TError = Exclude<Awaited<ReturnType<typeof client.donate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.donate.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.donate.post>[0]
            options?: Parameters<typeof client.donate.post>[1]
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
    const mutationDefaults = getPostDonateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostGetAuthenticationResultMutationKey() {
  return ['getAuthenticationResult', '/getAuthenticationResult', 'POST'] as const
}

export function getPostGetAuthenticationResultMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.getAuthenticationResult.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.getAuthenticationResult.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.getAuthenticationResult.post>[0]
      options?: Parameters<typeof client.getAuthenticationResult.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGetAuthenticationResultMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.getAuthenticationResult.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGetAuthenticationResult<
  TError = Exclude<Awaited<ReturnType<typeof client.getAuthenticationResult.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.getAuthenticationResult.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.getAuthenticationResult.post>[0]
            options?: Parameters<typeof client.getAuthenticationResult.post>[1]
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
    const mutationDefaults = getPostGetAuthenticationResultMutationOptions<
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

export function getPostRefundMutationKey() {
  return ['refund', '/refund', 'POST'] as const
}

export function getPostRefundMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.refund.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.refund.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.refund.post>[0]
      options?: Parameters<typeof client.refund.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRefundMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.refund.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRefund<
  TError = Exclude<Awaited<ReturnType<typeof client.refund.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.refund.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.refund.post>[0]
            options?: Parameters<typeof client.refund.post>[1]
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
    const mutationDefaults = getPostRefundMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostRetrieve3ds2ResultMutationKey() {
  return ['retrieve3ds2Result', '/retrieve3ds2Result', 'POST'] as const
}

export function getPostRetrieve3ds2ResultMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.retrieve3ds2Result.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.retrieve3ds2Result.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.retrieve3ds2Result.post>[0]
      options?: Parameters<typeof client.retrieve3ds2Result.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRetrieve3ds2ResultMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.retrieve3ds2Result.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRetrieve3ds2Result<
  TError = Exclude<Awaited<ReturnType<typeof client.retrieve3ds2Result.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.retrieve3ds2Result.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.retrieve3ds2Result.post>[0]
            options?: Parameters<typeof client.retrieve3ds2Result.post>[1]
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
    const mutationDefaults = getPostRetrieve3ds2ResultMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostTechnicalCancelMutationKey() {
  return ['technicalCancel', '/technicalCancel', 'POST'] as const
}

export function getPostTechnicalCancelMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.technicalCancel.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.technicalCancel.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.technicalCancel.post>[0]
      options?: Parameters<typeof client.technicalCancel.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTechnicalCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.technicalCancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTechnicalCancel<
  TError = Exclude<Awaited<ReturnType<typeof client.technicalCancel.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.technicalCancel.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.technicalCancel.post>[0]
            options?: Parameters<typeof client.technicalCancel.post>[1]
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
    const mutationDefaults = getPostTechnicalCancelMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostVoidPendingRefundMutationKey() {
  return ['voidPendingRefund', '/voidPendingRefund', 'POST'] as const
}

export function getPostVoidPendingRefundMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.voidPendingRefund.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.voidPendingRefund.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.voidPendingRefund.post>[0]
      options?: Parameters<typeof client.voidPendingRefund.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVoidPendingRefundMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.voidPendingRefund.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostVoidPendingRefund<
  TError = Exclude<Awaited<ReturnType<typeof client.voidPendingRefund.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.voidPendingRefund.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.voidPendingRefund.post>[0]
            options?: Parameters<typeof client.voidPendingRefund.post>[1]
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
    const mutationDefaults = getPostVoidPendingRefundMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
