import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getDelcsKey() {
  return ['delcs'] as const
}

export function getMalcsKey() {
  return ['malcs'] as const
}

export function getPalcsKey() {
  return ['palcs'] as const
}

export function getRelcsKey() {
  return ['relcs'] as const
}

export function getPostDelcsCertificateKey() {
  return ['delcs', '/delcs/certificate', 'POST'] as const
}

export function usePostDelcsCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.delcs.certificate.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.delcs.certificate.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.delcs.certificate.post>[0]
      options?: Parameters<typeof client.delcs.certificate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDelcsCertificateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.delcs.certificate.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.delcs.certificate.post>[0]
        options?: Parameters<typeof client.delcs.certificate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.delcs.certificate.post>[0]
            options?: Parameters<typeof client.delcs.certificate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.delcs.certificate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMalcsCertificateKey() {
  return ['malcs', '/malcs/certificate', 'POST'] as const
}

export function usePostMalcsCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.malcs.certificate.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.malcs.certificate.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.malcs.certificate.post>[0]
      options?: Parameters<typeof client.malcs.certificate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMalcsCertificateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.malcs.certificate.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.malcs.certificate.post>[0]
        options?: Parameters<typeof client.malcs.certificate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.malcs.certificate.post>[0]
            options?: Parameters<typeof client.malcs.certificate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.malcs.certificate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPalcsCertificateKey() {
  return ['palcs', '/palcs/certificate', 'POST'] as const
}

export function usePostPalcsCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.palcs.certificate.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.palcs.certificate.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.palcs.certificate.post>[0]
      options?: Parameters<typeof client.palcs.certificate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPalcsCertificateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.palcs.certificate.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.palcs.certificate.post>[0]
        options?: Parameters<typeof client.palcs.certificate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.palcs.certificate.post>[0]
            options?: Parameters<typeof client.palcs.certificate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.palcs.certificate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostRelcsCertificateKey() {
  return ['relcs', '/relcs/certificate', 'POST'] as const
}

export function usePostRelcsCertificate<
  TError = Exclude<Awaited<ReturnType<typeof client.relcs.certificate.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.relcs.certificate.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.relcs.certificate.post>[0]
      options?: Parameters<typeof client.relcs.certificate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRelcsCertificateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.relcs.certificate.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.relcs.certificate.post>[0]
        options?: Parameters<typeof client.relcs.certificate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.relcs.certificate.post>[0]
            options?: Parameters<typeof client.relcs.certificate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.relcs.certificate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
