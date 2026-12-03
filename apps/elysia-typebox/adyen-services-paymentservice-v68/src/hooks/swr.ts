import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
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

export function getPostAdjustAuthorisationKey() {
  return ['adjustAuthorisation', '/adjustAuthorisation', 'POST'] as const
}

export function usePostAdjustAuthorisation<
  TError = Exclude<Awaited<ReturnType<typeof client.adjustAuthorisation.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.adjustAuthorisation.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.adjustAuthorisation.post>[0]
      options?: Parameters<typeof client.adjustAuthorisation.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdjustAuthorisationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.adjustAuthorisation.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.adjustAuthorisation.post>[0]
        options?: Parameters<typeof client.adjustAuthorisation.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.adjustAuthorisation.post>[0]
            options?: Parameters<typeof client.adjustAuthorisation.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.adjustAuthorisation.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAuthoriseKey() {
  return ['authorise', '/authorise', 'POST'] as const
}

export function usePostAuthorise<
  TError = Exclude<Awaited<ReturnType<typeof client.authorise.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.authorise.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.authorise.post>[0]
      options?: Parameters<typeof client.authorise.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAuthoriseKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.authorise.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.authorise.post>[0]
        options?: Parameters<typeof client.authorise.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.authorise.post>[0]
            options?: Parameters<typeof client.authorise.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.authorise.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAuthorise3dKey() {
  return ['authorise3d', '/authorise3d', 'POST'] as const
}

export function usePostAuthorise3d<
  TError = Exclude<Awaited<ReturnType<typeof client.authorise3d.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.authorise3d.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.authorise3d.post>[0]
      options?: Parameters<typeof client.authorise3d.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAuthorise3dKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.authorise3d.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.authorise3d.post>[0]
        options?: Parameters<typeof client.authorise3d.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.authorise3d.post>[0]
            options?: Parameters<typeof client.authorise3d.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.authorise3d.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAuthorise3ds2Key() {
  return ['authorise3ds2', '/authorise3ds2', 'POST'] as const
}

export function usePostAuthorise3ds2<
  TError = Exclude<Awaited<ReturnType<typeof client.authorise3ds2.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.authorise3ds2.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.authorise3ds2.post>[0]
      options?: Parameters<typeof client.authorise3ds2.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAuthorise3ds2Key()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.authorise3ds2.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.authorise3ds2.post>[0]
        options?: Parameters<typeof client.authorise3ds2.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.authorise3ds2.post>[0]
            options?: Parameters<typeof client.authorise3ds2.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.authorise3ds2.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCancelKey() {
  return ['cancel', '/cancel', 'POST'] as const
}

export function usePostCancel<
  TError = Exclude<Awaited<ReturnType<typeof client.cancel.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.cancel.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.cancel.post>[0]
      options?: Parameters<typeof client.cancel.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCancelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.cancel.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.cancel.post>[0]
        options?: Parameters<typeof client.cancel.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.cancel.post>[0]
            options?: Parameters<typeof client.cancel.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.cancel.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCancelOrRefundKey() {
  return ['cancelOrRefund', '/cancelOrRefund', 'POST'] as const
}

export function usePostCancelOrRefund<
  TError = Exclude<Awaited<ReturnType<typeof client.cancelOrRefund.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.cancelOrRefund.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.cancelOrRefund.post>[0]
      options?: Parameters<typeof client.cancelOrRefund.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCancelOrRefundKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.cancelOrRefund.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.cancelOrRefund.post>[0]
        options?: Parameters<typeof client.cancelOrRefund.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.cancelOrRefund.post>[0]
            options?: Parameters<typeof client.cancelOrRefund.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.cancelOrRefund.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCaptureKey() {
  return ['capture', '/capture', 'POST'] as const
}

export function usePostCapture<
  TError = Exclude<Awaited<ReturnType<typeof client.capture.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.capture.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.capture.post>[0]
      options?: Parameters<typeof client.capture.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCaptureKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.capture.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.capture.post>[0]
        options?: Parameters<typeof client.capture.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.capture.post>[0]
            options?: Parameters<typeof client.capture.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.capture.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDonateKey() {
  return ['donate', '/donate', 'POST'] as const
}

export function usePostDonate<
  TError = Exclude<Awaited<ReturnType<typeof client.donate.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.donate.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.donate.post>[0]
      options?: Parameters<typeof client.donate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDonateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.donate.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.donate.post>[0]
        options?: Parameters<typeof client.donate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.donate.post>[0]
            options?: Parameters<typeof client.donate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.donate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGetAuthenticationResultKey() {
  return ['getAuthenticationResult', '/getAuthenticationResult', 'POST'] as const
}

export function usePostGetAuthenticationResult<
  TError = Exclude<Awaited<ReturnType<typeof client.getAuthenticationResult.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.getAuthenticationResult.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.getAuthenticationResult.post>[0]
      options?: Parameters<typeof client.getAuthenticationResult.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGetAuthenticationResultKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.getAuthenticationResult.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.getAuthenticationResult.post>[0]
        options?: Parameters<typeof client.getAuthenticationResult.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.getAuthenticationResult.post>[0]
            options?: Parameters<typeof client.getAuthenticationResult.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.getAuthenticationResult.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostRefundKey() {
  return ['refund', '/refund', 'POST'] as const
}

export function usePostRefund<
  TError = Exclude<Awaited<ReturnType<typeof client.refund.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.refund.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.refund.post>[0]
      options?: Parameters<typeof client.refund.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRefundKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.refund.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.refund.post>[0]
        options?: Parameters<typeof client.refund.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.refund.post>[0]
            options?: Parameters<typeof client.refund.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.refund.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostRetrieve3ds2ResultKey() {
  return ['retrieve3ds2Result', '/retrieve3ds2Result', 'POST'] as const
}

export function usePostRetrieve3ds2Result<
  TError = Exclude<Awaited<ReturnType<typeof client.retrieve3ds2Result.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.retrieve3ds2Result.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.retrieve3ds2Result.post>[0]
      options?: Parameters<typeof client.retrieve3ds2Result.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRetrieve3ds2ResultKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.retrieve3ds2Result.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.retrieve3ds2Result.post>[0]
        options?: Parameters<typeof client.retrieve3ds2Result.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.retrieve3ds2Result.post>[0]
            options?: Parameters<typeof client.retrieve3ds2Result.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.retrieve3ds2Result.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTechnicalCancelKey() {
  return ['technicalCancel', '/technicalCancel', 'POST'] as const
}

export function usePostTechnicalCancel<
  TError = Exclude<Awaited<ReturnType<typeof client.technicalCancel.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.technicalCancel.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.technicalCancel.post>[0]
      options?: Parameters<typeof client.technicalCancel.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTechnicalCancelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.technicalCancel.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.technicalCancel.post>[0]
        options?: Parameters<typeof client.technicalCancel.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.technicalCancel.post>[0]
            options?: Parameters<typeof client.technicalCancel.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.technicalCancel.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostVoidPendingRefundKey() {
  return ['voidPendingRefund', '/voidPendingRefund', 'POST'] as const
}

export function usePostVoidPendingRefund<
  TError = Exclude<Awaited<ReturnType<typeof client.voidPendingRefund.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.voidPendingRefund.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.voidPendingRefund.post>[0]
      options?: Parameters<typeof client.voidPendingRefund.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostVoidPendingRefundKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.voidPendingRefund.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.voidPendingRefund.post>[0]
        options?: Parameters<typeof client.voidPendingRefund.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.voidPendingRefund.post>[0]
            options?: Parameters<typeof client.voidPendingRefund.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.voidPendingRefund.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
