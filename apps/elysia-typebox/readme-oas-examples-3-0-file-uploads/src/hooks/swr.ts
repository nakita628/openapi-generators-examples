import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getAnythingKey() {
  return ['anything'] as const
}

export function getPostAnythingImagePngKey() {
  return ['anything', '/anything/image-png', 'POST'] as const
}

export function usePostAnythingImagePng<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.anything)['image-png']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.anything)['image-png']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.anything)['image-png']['post']>[0]
      options?: Parameters<(typeof client.anything)['image-png']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAnythingImagePngKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.anything)['image-png']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.anything)['image-png']['post']>[0]
        options?: Parameters<(typeof client.anything)['image-png']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.anything)['image-png']['post']>[0]
            options?: Parameters<(typeof client.anything)['image-png']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.anything['image-png'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutAnythingMultipartFormdataKey() {
  return ['anything', '/anything/multipart-formdata', 'PUT'] as const
}

export function usePutAnythingMultipartFormdata<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.anything)['multipart-formdata']['put']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.anything)['multipart-formdata']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.anything)['multipart-formdata']['put']>[0]
      options?: Parameters<(typeof client.anything)['multipart-formdata']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAnythingMultipartFormdataKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.anything)['multipart-formdata']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.anything)['multipart-formdata']['put']>[0]
        options?: Parameters<(typeof client.anything)['multipart-formdata']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.anything)['multipart-formdata']['put']>[0]
            options?: Parameters<(typeof client.anything)['multipart-formdata']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.anything['multipart-formdata'].put(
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

export function getPostAnythingMultipartFormdataKey() {
  return ['anything', '/anything/multipart-formdata', 'POST'] as const
}

export function usePostAnythingMultipartFormdata<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.anything)['multipart-formdata']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.anything)['multipart-formdata']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.anything)['multipart-formdata']['post']>[0]
      options?: Parameters<(typeof client.anything)['multipart-formdata']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAnythingMultipartFormdataKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.anything)['multipart-formdata']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.anything)['multipart-formdata']['post']>[0]
        options?: Parameters<(typeof client.anything)['multipart-formdata']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.anything)['multipart-formdata']['post']>[0]
            options?: Parameters<(typeof client.anything)['multipart-formdata']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.anything['multipart-formdata'].post(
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
