import { useMutation, mutationOptions } from '@tanstack/vue-query'
import type { UseMutationOptions, QueryClient } from '@tanstack/vue-query'
import { client } from '../lib'

export function getAnythingKey() {
  return ['anything'] as const
}

export function getPostAnythingImagePngMutationKey() {
  return ['anything', '/anything/image-png', 'POST'] as const
}

export function getPostAnythingImagePngMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.anything)['image-png']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.anything)['image-png']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.anything)['image-png']['post']>[0]
      options?: Parameters<(typeof client.anything)['image-png']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAnythingImagePngMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.anything['image-png'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAnythingImagePng<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.anything)['image-png']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.anything)['image-png']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.anything)['image-png']['post']>[0]
            options?: Parameters<(typeof client.anything)['image-png']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAnythingImagePngMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutAnythingMultipartFormdataMutationKey() {
  return ['anything', '/anything/multipart-formdata', 'PUT'] as const
}

export function getPutAnythingMultipartFormdataMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.anything)['multipart-formdata']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.anything)['multipart-formdata']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.anything)['multipart-formdata']['put']>[0]
      options?: Parameters<(typeof client.anything)['multipart-formdata']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAnythingMultipartFormdataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.anything['multipart-formdata'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAnythingMultipartFormdata<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.anything)['multipart-formdata']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.anything)['multipart-formdata']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.anything)['multipart-formdata']['put']>[0]
            options?: Parameters<(typeof client.anything)['multipart-formdata']['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAnythingMultipartFormdataMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAnythingMultipartFormdataMutationKey() {
  return ['anything', '/anything/multipart-formdata', 'POST'] as const
}

export function getPostAnythingMultipartFormdataMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.anything)['multipart-formdata']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.anything)['multipart-formdata']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.anything)['multipart-formdata']['post']>[0]
      options?: Parameters<(typeof client.anything)['multipart-formdata']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAnythingMultipartFormdataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.anything['multipart-formdata'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAnythingMultipartFormdata<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.anything)['multipart-formdata']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.anything)['multipart-formdata']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.anything)['multipart-formdata']['post']>[0]
            options?: Parameters<(typeof client.anything)['multipart-formdata']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAnythingMultipartFormdataMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
