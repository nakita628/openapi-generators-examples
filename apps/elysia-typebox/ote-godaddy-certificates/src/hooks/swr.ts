import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getV1Key() {
  return ['v1'] as const
}

export function getV2Key() {
  return ['v2'] as const
}

export function getPostV1CertificatesKey() {
  return ['v1', '/v1/certificates', 'POST'] as const
}

export function usePostV1Certificates<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.certificates.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.certificates.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.certificates.post>[0]
      options?: Parameters<typeof client.v1.certificates.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1CertificatesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.certificates.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.certificates.post>[0]
        options?: Parameters<typeof client.v1.certificates.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.certificates.post>[0]
            options?: Parameters<typeof client.v1.certificates.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.certificates.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1CertificatesValidateKey() {
  return ['v1', '/v1/certificates/validate', 'POST'] as const
}

export function usePostV1CertificatesValidate<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.certificates.validate.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.certificates.validate.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.certificates.validate.post>[0]
      options?: Parameters<typeof client.v1.certificates.validate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1CertificatesValidateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.certificates.validate.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.certificates.validate.post>[0]
        options?: Parameters<typeof client.v1.certificates.validate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.certificates.validate.post>[0]
            options?: Parameters<typeof client.v1.certificates.validate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.certificates.validate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1CertificatesCertificateIdKey(
  params: Parameters<typeof client.v1.certificates>[0],
) {
  return ['v1', '/v1/certificates/{certificateId}', params] as const
}

export function useGetV1CertificatesCertificateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.certificates>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.certificates>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1CertificatesCertificateIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.certificates(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1CertificatesCertificateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.certificates>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.certificates>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1CertificatesCertificateIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.certificates(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1CertificatesCertificateIdActionsKey(
  params: Parameters<typeof client.v1.certificates>[0],
) {
  return ['v1', '/v1/certificates/{certificateId}/actions', params] as const
}

export function useGetV1CertificatesCertificateIdActions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['actions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.certificates>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['actions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.certificates>['actions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1CertificatesCertificateIdActionsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['actions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.certificates(params).actions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1CertificatesCertificateIdActions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['actions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.certificates>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['actions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.certificates>['actions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1CertificatesCertificateIdActionsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['actions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.certificates(params).actions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1CertificatesCertificateIdCallbackKey(
  params: Parameters<typeof client.v1.certificates>[0],
) {
  return ['v1', '/v1/certificates/{certificateId}/callback', params] as const
}

export function useGetV1CertificatesCertificateIdCallback<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['callback']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.certificates>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['callback']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.certificates>['callback']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1CertificatesCertificateIdCallbackKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['callback']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.certificates(params).callback.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1CertificatesCertificateIdCallback<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['callback']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.certificates>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['callback']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.certificates>['callback']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1CertificatesCertificateIdCallbackKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['callback']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.certificates(params).callback.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1CertificatesCertificateIdCallbackKey() {
  return ['v1', '/v1/certificates/{certificateId}/callback', 'PUT'] as const
}

export function usePutV1CertificatesCertificateIdCallback<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['callback']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.certificates>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['callback']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.certificates>['callback']['put']>[0]
        options: Parameters<ReturnType<typeof client.v1.certificates>['callback']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1CertificatesCertificateIdCallbackKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['callback']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.certificates>['callback']['put']>[0]
        options: Parameters<ReturnType<typeof client.v1.certificates>['callback']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.certificates>['callback']['put']>[0]
            options: Parameters<ReturnType<typeof client.v1.certificates>['callback']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .certificates(params)
          .callback.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1CertificatesCertificateIdCallbackKey() {
  return ['v1', '/v1/certificates/{certificateId}/callback', 'DELETE'] as const
}

export function useDeleteV1CertificatesCertificateIdCallback<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['callback']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.certificates>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['callback']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.certificates>['callback']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.certificates>['callback']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1CertificatesCertificateIdCallbackKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['callback']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.certificates>['callback']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.certificates>['callback']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.certificates>['callback']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.certificates>['callback']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .certificates(params)
          .callback.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1CertificatesCertificateIdCancelKey() {
  return ['v1', '/v1/certificates/{certificateId}/cancel', 'POST'] as const
}

export function usePostV1CertificatesCertificateIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['cancel']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.certificates>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['cancel']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.certificates>['cancel']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.certificates>['cancel']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1CertificatesCertificateIdCancelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['cancel']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.certificates>['cancel']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.certificates>['cancel']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.certificates>['cancel']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.certificates>['cancel']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .certificates(params)
          .cancel.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1CertificatesCertificateIdDownloadKey(
  params: Parameters<typeof client.v1.certificates>[0],
) {
  return ['v1', '/v1/certificates/{certificateId}/download', params] as const
}

export function useGetV1CertificatesCertificateIdDownload<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['download']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.certificates>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['download']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.certificates>['download']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1CertificatesCertificateIdDownloadKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['download']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.certificates(params).download.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1CertificatesCertificateIdDownload<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['download']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.certificates>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['download']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.certificates>['download']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1CertificatesCertificateIdDownloadKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['download']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.certificates(params).download.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1CertificatesCertificateIdEmailHistoryKey(
  params: Parameters<typeof client.v1.certificates>[0],
) {
  return ['v1', '/v1/certificates/{certificateId}/email/history', params] as const
}

export function useGetV1CertificatesCertificateIdEmailHistory<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.certificates>['email']['history']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.certificates>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['email']['history']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.certificates>['email']['history']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1CertificatesCertificateIdEmailHistoryKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['email']['history']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .certificates(params)
          .email.history.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1CertificatesCertificateIdEmailHistory<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.certificates>['email']['history']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.certificates>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['email']['history']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.certificates>['email']['history']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1CertificatesCertificateIdEmailHistoryKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['email']['history']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .certificates(params)
          .email.history.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1CertificatesCertificateIdEmailResendEmailAddressKey() {
  return ['v1', '/v1/certificates/{certificateId}/email/resend/{emailAddress}', 'POST'] as const
}

export function usePostV1CertificatesCertificateIdEmailResendEmailAddress<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.certificates>['email']['resend']>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.certificates>[0],
  params2: Parameters<ReturnType<typeof client.v1.certificates>['email']['resend']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.certificates>['email']['resend']>['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v1.certificates>['email']['resend']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.certificates>['email']['resend']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1CertificatesCertificateIdEmailResendEmailAddressKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.certificates>['email']['resend']>['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v1.certificates>['email']['resend']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.certificates>['email']['resend']>['post']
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
            body?: Parameters<
              ReturnType<ReturnType<typeof client.v1.certificates>['email']['resend']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.certificates>['email']['resend']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .certificates(params)
          .email.resend(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1CertificatesCertificateIdEmailEmailIdResendKey() {
  return ['v1', '/v1/certificates/{certificateId}/email/{emailId}/resend', 'POST'] as const
}

export function usePostV1CertificatesCertificateIdEmailEmailIdResend<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.certificates>['email']>['resend']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.certificates>[0],
  params2: Parameters<ReturnType<typeof client.v1.certificates>['email']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.certificates>['email']>['resend']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v1.certificates>['email']>['resend']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.certificates>['email']>['resend']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1CertificatesCertificateIdEmailEmailIdResendKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.certificates>['email']>['resend']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v1.certificates>['email']>['resend']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.certificates>['email']>['resend']['post']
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
            body?: Parameters<
              ReturnType<ReturnType<typeof client.v1.certificates>['email']>['resend']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.certificates>['email']>['resend']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .certificates(params)
          .email(params2)
          .resend.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1CertificatesCertificateIdEmailEmailIdResendEmailAddressKey() {
  return [
    'v1',
    '/v1/certificates/{certificateId}/email/{emailId}/resend/{emailAddress}',
    'POST',
  ] as const
}

export function usePostV1CertificatesCertificateIdEmailEmailIdResendEmailAddress<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1.certificates>['email']>['resend']>['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.certificates>[0],
  params2: Parameters<ReturnType<typeof client.v1.certificates>['email']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.certificates>['email']>['resend']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.certificates>['email']>['resend']
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.certificates>['email']>['resend']
          >['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.certificates>['email']>['resend']
          >['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1CertificatesCertificateIdEmailEmailIdResendEmailAddressKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.certificates>['email']>['resend']
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.certificates>['email']>['resend']
          >['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.certificates>['email']>['resend']
          >['post']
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
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.certificates>['email']>['resend']
              >['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.certificates>['email']>['resend']
              >['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .certificates(params)
          .email(params2)
          .resend(params3)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1CertificatesCertificateIdReissueKey() {
  return ['v1', '/v1/certificates/{certificateId}/reissue', 'POST'] as const
}

export function usePostV1CertificatesCertificateIdReissue<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['reissue']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.certificates>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['reissue']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.certificates>['reissue']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.certificates>['reissue']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1CertificatesCertificateIdReissueKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['reissue']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.certificates>['reissue']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.certificates>['reissue']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.certificates>['reissue']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.certificates>['reissue']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .certificates(params)
          .reissue.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1CertificatesCertificateIdRenewKey() {
  return ['v1', '/v1/certificates/{certificateId}/renew', 'POST'] as const
}

export function usePostV1CertificatesCertificateIdRenew<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['renew']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.certificates>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['renew']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.certificates>['renew']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.certificates>['renew']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1CertificatesCertificateIdRenewKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['renew']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.certificates>['renew']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.certificates>['renew']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.certificates>['renew']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.certificates>['renew']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .certificates(params)
          .renew.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1CertificatesCertificateIdRevokeKey() {
  return ['v1', '/v1/certificates/{certificateId}/revoke', 'POST'] as const
}

export function usePostV1CertificatesCertificateIdRevoke<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['revoke']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.certificates>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['revoke']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.certificates>['revoke']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.certificates>['revoke']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1CertificatesCertificateIdRevokeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['revoke']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.certificates>['revoke']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.certificates>['revoke']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.certificates>['revoke']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.certificates>['revoke']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .certificates(params)
          .revoke.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1CertificatesCertificateIdSiteSealKey(
  params: Parameters<typeof client.v1.certificates>[0],
  options?: Parameters<ReturnType<typeof client.v1.certificates>['siteSeal']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/certificates/{certificateId}/siteSeal', params, keyArgs] as const
}

export function useGetV1CertificatesCertificateIdSiteSeal<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['siteSeal']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.certificates>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['siteSeal']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.certificates>['siteSeal']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1CertificatesCertificateIdSiteSealKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['siteSeal']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.certificates(params).siteSeal.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1CertificatesCertificateIdSiteSeal<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['siteSeal']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.certificates>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['siteSeal']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.certificates>['siteSeal']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1CertificatesCertificateIdSiteSealKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['siteSeal']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.certificates(params).siteSeal.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1CertificatesCertificateIdVerifyDomainControlKey() {
  return ['v1', '/v1/certificates/{certificateId}/verifyDomainControl', 'POST'] as const
}

export function usePostV1CertificatesCertificateIdVerifyDomainControl<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.certificates>['verifyDomainControl']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.certificates>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.certificates>['verifyDomainControl']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.v1.certificates>['verifyDomainControl']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.certificates>['verifyDomainControl']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1CertificatesCertificateIdVerifyDomainControlKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.certificates>['verifyDomainControl']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.v1.certificates>['verifyDomainControl']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.certificates>['verifyDomainControl']['post']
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
            body?: Parameters<
              ReturnType<typeof client.v1.certificates>['verifyDomainControl']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.certificates>['verifyDomainControl']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .certificates(params)
          .verifyDomainControl.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2CertificatesKey(options: Parameters<typeof client.v2.certificates.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/certificates', keyArgs] as const
}

export function useGetV2Certificates<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.certificates.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.certificates.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v2.certificates.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CertificatesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v2.certificates.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.certificates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2Certificates<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.certificates.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.certificates.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v2.certificates.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CertificatesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v2.certificates.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.certificates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2CertificatesDownloadKey(
  options: Parameters<typeof client.v2.certificates.download.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/certificates/download', keyArgs] as const
}

export function useGetV2CertificatesDownload<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.certificates.download.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.certificates.download.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v2.certificates.download.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CertificatesDownloadKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v2.certificates.download.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.certificates.download.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2CertificatesDownload<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.certificates.download.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.certificates.download.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v2.certificates.download.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CertificatesDownloadKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v2.certificates.download.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.certificates.download.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2CustomersCustomerIdCertificatesKey(
  params: Parameters<typeof client.v2.customers>[0],
  options?: Parameters<ReturnType<typeof client.v2.customers>['certificates']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/customers/{customerId}/certificates', params, keyArgs] as const
}

export function useGetV2CustomersCustomerIdCertificates<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.customers>['certificates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.customers>['certificates']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.customers>['certificates']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CustomersCustomerIdCertificatesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.customers>['certificates']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.customers(params).certificates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2CustomersCustomerIdCertificates<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.customers>['certificates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.customers>['certificates']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.customers>['certificates']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CustomersCustomerIdCertificatesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.customers>['certificates']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.customers(params).certificates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2CustomersCustomerIdCertificatesAcmeExternalAccountBindingKey(
  params: Parameters<typeof client.v2.customers>[0],
) {
  return [
    'v2',
    '/v2/customers/{customerId}/certificates/acme/externalAccountBinding',
    params,
  ] as const
}

export function useGetV2CustomersCustomerIdCertificatesAcmeExternalAccountBinding<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.v2.customers
        >['certificates']['acme']['externalAccountBinding']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.v2.customers
            >['certificates']['acme']['externalAccountBinding']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        typeof client.v2.customers
      >['certificates']['acme']['externalAccountBinding']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CustomersCustomerIdCertificatesAcmeExternalAccountBindingKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.v2.customers
            >['certificates']['acme']['externalAccountBinding']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .customers(params)
          .certificates.acme.externalAccountBinding.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2CustomersCustomerIdCertificatesAcmeExternalAccountBinding<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.v2.customers
        >['certificates']['acme']['externalAccountBinding']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.v2.customers
            >['certificates']['acme']['externalAccountBinding']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        typeof client.v2.customers
      >['certificates']['acme']['externalAccountBinding']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CustomersCustomerIdCertificatesAcmeExternalAccountBindingKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.v2.customers
            >['certificates']['acme']['externalAccountBinding']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .customers(params)
          .certificates.acme.externalAccountBinding.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2CustomersCustomerIdCertificatesCertificateIdKey(
  params: Parameters<typeof client.v2.customers>[0],
  params2: Parameters<ReturnType<typeof client.v2.customers>['certificates']>[0],
) {
  return ['v2', '/v2/customers/{customerId}/certificates/{certificateId}', params, params2] as const
}

export function useGetV2CustomersCustomerIdCertificatesCertificateId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.customers>['certificates']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customers>[0],
  params2: Parameters<ReturnType<typeof client.v2.customers>['certificates']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.customers>['certificates']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.customers>['certificates']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CustomersCustomerIdCertificatesCertificateIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.customers>['certificates']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .customers(params)
          .certificates(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2CustomersCustomerIdCertificatesCertificateId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.customers>['certificates']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customers>[0],
  params2: Parameters<ReturnType<typeof client.v2.customers>['certificates']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.customers>['certificates']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.customers>['certificates']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CustomersCustomerIdCertificatesCertificateIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.customers>['certificates']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .customers(params)
          .certificates(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2CustomersCustomerIdCertificatesCertificateIdDomainVerificationsKey(
  params: Parameters<typeof client.v2.customers>[0],
  params2: Parameters<ReturnType<typeof client.v2.customers>['certificates']>[0],
) {
  return [
    'v2',
    '/v2/customers/{customerId}/certificates/{certificateId}/domainVerifications',
    params,
    params2,
  ] as const
}

export function useGetV2CustomersCustomerIdCertificatesCertificateIdDomainVerifications<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.customers>['certificates']
        >['domainVerifications']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customers>[0],
  params2: Parameters<ReturnType<typeof client.v2.customers>['certificates']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v2.customers>['certificates']
            >['domainVerifications']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v2.customers>['certificates']
      >['domainVerifications']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CustomersCustomerIdCertificatesCertificateIdDomainVerificationsKey(
            params,
            params2,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v2.customers>['certificates']
            >['domainVerifications']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .customers(params)
          .certificates(params2)
          .domainVerifications.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2CustomersCustomerIdCertificatesCertificateIdDomainVerifications<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.customers>['certificates']
        >['domainVerifications']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customers>[0],
  params2: Parameters<ReturnType<typeof client.v2.customers>['certificates']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v2.customers>['certificates']
            >['domainVerifications']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v2.customers>['certificates']
      >['domainVerifications']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CustomersCustomerIdCertificatesCertificateIdDomainVerificationsKey(
            params,
            params2,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v2.customers>['certificates']
            >['domainVerifications']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .customers(params)
          .certificates(params2)
          .domainVerifications.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2CustomersCustomerIdCertificatesCertificateIdDomainVerificationsDomainKey(
  params: Parameters<typeof client.v2.customers>[0],
  params2: Parameters<ReturnType<typeof client.v2.customers>['certificates']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.customers>['certificates']>['domainVerifications']
  >[0],
) {
  return [
    'v2',
    '/v2/customers/{customerId}/certificates/{certificateId}/domainVerifications/{domain}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetV2CustomersCustomerIdCertificatesCertificateIdDomainVerificationsDomain<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.customers>['certificates']>['domainVerifications']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customers>[0],
  params2: Parameters<ReturnType<typeof client.v2.customers>['certificates']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.customers>['certificates']>['domainVerifications']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v2.customers>['certificates']
              >['domainVerifications']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.customers>['certificates']>['domainVerifications']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CustomersCustomerIdCertificatesCertificateIdDomainVerificationsDomainKey(
            params,
            params2,
            params3,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v2.customers>['certificates']
              >['domainVerifications']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .customers(params)
          .certificates(params2)
          .domainVerifications(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2CustomersCustomerIdCertificatesCertificateIdDomainVerificationsDomain<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.customers>['certificates']>['domainVerifications']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customers>[0],
  params2: Parameters<ReturnType<typeof client.v2.customers>['certificates']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v2.customers>['certificates']>['domainVerifications']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v2.customers>['certificates']
              >['domainVerifications']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.customers>['certificates']>['domainVerifications']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2CustomersCustomerIdCertificatesCertificateIdDomainVerificationsDomainKey(
            params,
            params2,
            params3,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v2.customers>['certificates']
              >['domainVerifications']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .customers(params)
          .certificates(params2)
          .domainVerifications(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
