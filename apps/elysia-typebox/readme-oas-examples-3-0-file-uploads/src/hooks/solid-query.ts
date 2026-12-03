import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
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

export function createPostAnythingImagePng<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.anything)['image-png']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAnythingImagePngMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPutAnythingMultipartFormdata<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.anything)['multipart-formdata']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutAnythingMultipartFormdataMutationOptions<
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

export function createPostAnythingMultipartFormdata<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.anything)['multipart-formdata']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAnythingMultipartFormdataMutationOptions<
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
