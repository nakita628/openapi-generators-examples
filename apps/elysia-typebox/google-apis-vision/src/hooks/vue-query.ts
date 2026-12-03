import { useMutation, mutationOptions } from '@tanstack/vue-query'
import type { UseMutationOptions, QueryClient } from '@tanstack/vue-query'
import { toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { client } from '../lib'

export function getV1p1beta1Key() {
  return ['v1p1beta1'] as const
}

export function getPostV1p1beta1FilesAnnotateMutationKey() {
  return ['v1p1beta1', '/v1p1beta1/files:annotate', 'POST'] as const
}

export function getPostV1p1beta1FilesAnnotateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1p1beta1)['files:annotate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1p1beta1)['files:annotate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1p1beta1)['files:annotate']['post']>[0]
      options?: Parameters<(typeof client.v1p1beta1)['files:annotate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1p1beta1FilesAnnotateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1p1beta1['files:annotate'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1p1beta1FilesAnnotate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1p1beta1)['files:annotate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1p1beta1)['files:annotate']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v1p1beta1)['files:annotate']['post']>[0]
            options?: Parameters<(typeof client.v1p1beta1)['files:annotate']['post']>[1]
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
  const mutationDefaults = getPostV1p1beta1FilesAnnotateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1p1beta1FilesAsyncBatchAnnotateMutationKey() {
  return ['v1p1beta1', '/v1p1beta1/files:asyncBatchAnnotate', 'POST'] as const
}

export function getPostV1p1beta1FilesAsyncBatchAnnotateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1p1beta1)['files:asyncBatchAnnotate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1p1beta1)['files:asyncBatchAnnotate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1p1beta1)['files:asyncBatchAnnotate']['post']>[0]
      options?: Parameters<(typeof client.v1p1beta1)['files:asyncBatchAnnotate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1p1beta1FilesAsyncBatchAnnotateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1p1beta1['files:asyncBatchAnnotate'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1p1beta1FilesAsyncBatchAnnotate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1p1beta1)['files:asyncBatchAnnotate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1p1beta1)['files:asyncBatchAnnotate']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v1p1beta1)['files:asyncBatchAnnotate']['post']>[0]
            options?: Parameters<(typeof client.v1p1beta1)['files:asyncBatchAnnotate']['post']>[1]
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
  const mutationDefaults = getPostV1p1beta1FilesAsyncBatchAnnotateMutationOptions<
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

export function getPostV1p1beta1ImagesAnnotateMutationKey() {
  return ['v1p1beta1', '/v1p1beta1/images:annotate', 'POST'] as const
}

export function getPostV1p1beta1ImagesAnnotateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1p1beta1)['images:annotate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1p1beta1)['images:annotate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1p1beta1)['images:annotate']['post']>[0]
      options?: Parameters<(typeof client.v1p1beta1)['images:annotate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1p1beta1ImagesAnnotateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1p1beta1['images:annotate'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1p1beta1ImagesAnnotate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1p1beta1)['images:annotate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1p1beta1)['images:annotate']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v1p1beta1)['images:annotate']['post']>[0]
            options?: Parameters<(typeof client.v1p1beta1)['images:annotate']['post']>[1]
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
  const mutationDefaults = getPostV1p1beta1ImagesAnnotateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1p1beta1ImagesAsyncBatchAnnotateMutationKey() {
  return ['v1p1beta1', '/v1p1beta1/images:asyncBatchAnnotate', 'POST'] as const
}

export function getPostV1p1beta1ImagesAsyncBatchAnnotateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1p1beta1)['images:asyncBatchAnnotate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1p1beta1)['images:asyncBatchAnnotate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1p1beta1)['images:asyncBatchAnnotate']['post']>[0]
      options?: Parameters<(typeof client.v1p1beta1)['images:asyncBatchAnnotate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1p1beta1ImagesAsyncBatchAnnotateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1p1beta1['images:asyncBatchAnnotate'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV1p1beta1ImagesAsyncBatchAnnotate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1p1beta1)['images:asyncBatchAnnotate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1p1beta1)['images:asyncBatchAnnotate']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v1p1beta1)['images:asyncBatchAnnotate']['post']>[0]
            options?: Parameters<(typeof client.v1p1beta1)['images:asyncBatchAnnotate']['post']>[1]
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
  const mutationDefaults = getPostV1p1beta1ImagesAsyncBatchAnnotateMutationOptions<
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

export function getPostV1p1beta1ParentFilesAnnotateMutationKey() {
  return ['v1p1beta1', '/v1p1beta1/{parent}/files:annotate', 'POST'] as const
}

export function getPostV1p1beta1ParentFilesAnnotateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1p1beta1>['files:annotate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1p1beta1>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1p1beta1>['files:annotate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1p1beta1>['files:annotate']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1p1beta1>['files:annotate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1p1beta1ParentFilesAnnotateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .v1p1beta1(toValue(params))
        ['files:annotate'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1p1beta1ParentFilesAnnotate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1p1beta1>['files:annotate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1p1beta1>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1p1beta1>['files:annotate']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1p1beta1>['files:annotate']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1p1beta1>['files:annotate']['post']>[1]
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
  const mutationDefaults = getPostV1p1beta1ParentFilesAnnotateMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1p1beta1ParentFilesAsyncBatchAnnotateMutationKey() {
  return ['v1p1beta1', '/v1p1beta1/{parent}/files:asyncBatchAnnotate', 'POST'] as const
}

export function getPostV1p1beta1ParentFilesAsyncBatchAnnotateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1p1beta1>['files:asyncBatchAnnotate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1p1beta1>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1p1beta1>['files:asyncBatchAnnotate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1p1beta1>['files:asyncBatchAnnotate']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.v1p1beta1>['files:asyncBatchAnnotate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1p1beta1ParentFilesAsyncBatchAnnotateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .v1p1beta1(toValue(params))
        ['files:asyncBatchAnnotate'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1p1beta1ParentFilesAsyncBatchAnnotate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1p1beta1>['files:asyncBatchAnnotate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1p1beta1>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1p1beta1>['files:asyncBatchAnnotate']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v1p1beta1>['files:asyncBatchAnnotate']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1p1beta1>['files:asyncBatchAnnotate']['post']
            >[1]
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
  const mutationDefaults = getPostV1p1beta1ParentFilesAsyncBatchAnnotateMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1p1beta1ParentImagesAnnotateMutationKey() {
  return ['v1p1beta1', '/v1p1beta1/{parent}/images:annotate', 'POST'] as const
}

export function getPostV1p1beta1ParentImagesAnnotateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1p1beta1>['images:annotate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1p1beta1>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1p1beta1>['images:annotate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1p1beta1>['images:annotate']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1p1beta1>['images:annotate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1p1beta1ParentImagesAnnotateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .v1p1beta1(toValue(params))
        ['images:annotate'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1p1beta1ParentImagesAnnotate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1p1beta1>['images:annotate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1p1beta1>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1p1beta1>['images:annotate']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1p1beta1>['images:annotate']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1p1beta1>['images:annotate']['post']>[1]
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
  const mutationDefaults = getPostV1p1beta1ParentImagesAnnotateMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1p1beta1ParentImagesAsyncBatchAnnotateMutationKey() {
  return ['v1p1beta1', '/v1p1beta1/{parent}/images:asyncBatchAnnotate', 'POST'] as const
}

export function getPostV1p1beta1ParentImagesAsyncBatchAnnotateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1p1beta1>['images:asyncBatchAnnotate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1p1beta1>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1p1beta1>['images:asyncBatchAnnotate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1p1beta1>['images:asyncBatchAnnotate']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.v1p1beta1>['images:asyncBatchAnnotate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1p1beta1ParentImagesAsyncBatchAnnotateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .v1p1beta1(toValue(params))
        ['images:asyncBatchAnnotate'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1p1beta1ParentImagesAsyncBatchAnnotate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1p1beta1>['images:asyncBatchAnnotate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1p1beta1>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1p1beta1>['images:asyncBatchAnnotate']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v1p1beta1>['images:asyncBatchAnnotate']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1p1beta1>['images:asyncBatchAnnotate']['post']
            >[1]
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
  const mutationDefaults = getPostV1p1beta1ParentImagesAsyncBatchAnnotateMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
