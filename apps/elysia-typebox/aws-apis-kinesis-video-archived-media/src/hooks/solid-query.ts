import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getGetClipKey() {
  return ['getClip'] as const
}

export function getGetDASHStreamingSessionURLKey() {
  return ['getDASHStreamingSessionURL'] as const
}

export function getGetHLSStreamingSessionURLKey() {
  return ['getHLSStreamingSessionURL'] as const
}

export function getGetImagesKey() {
  return ['getImages'] as const
}

export function getGetMediaForFragmentListKey() {
  return ['getMediaForFragmentList'] as const
}

export function getListFragmentsKey() {
  return ['listFragments'] as const
}

export function getPostGetClipMutationKey() {
  return ['getClip', '/getClip', 'POST'] as const
}

export function getPostGetClipMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.getClip.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.getClip.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.getClip.post>[0]
      options?: Parameters<typeof client.getClip.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGetClipMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.getClip.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGetClip<
  TError = Exclude<Awaited<ReturnType<typeof client.getClip.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.getClip.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.getClip.post>[0]
            options?: Parameters<typeof client.getClip.post>[1]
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
    const mutationDefaults = getPostGetClipMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostGetDASHStreamingSessionURLMutationKey() {
  return ['getDASHStreamingSessionURL', '/getDASHStreamingSessionURL', 'POST'] as const
}

export function getPostGetDASHStreamingSessionURLMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.getDASHStreamingSessionURL.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.getDASHStreamingSessionURL.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.getDASHStreamingSessionURL.post>[0]
      options?: Parameters<typeof client.getDASHStreamingSessionURL.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGetDASHStreamingSessionURLMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.getDASHStreamingSessionURL.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGetDASHStreamingSessionURL<
  TError = Exclude<
    Awaited<ReturnType<typeof client.getDASHStreamingSessionURL.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.getDASHStreamingSessionURL.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.getDASHStreamingSessionURL.post>[0]
            options?: Parameters<typeof client.getDASHStreamingSessionURL.post>[1]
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
    const mutationDefaults = getPostGetDASHStreamingSessionURLMutationOptions<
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

export function getPostGetHLSStreamingSessionURLMutationKey() {
  return ['getHLSStreamingSessionURL', '/getHLSStreamingSessionURL', 'POST'] as const
}

export function getPostGetHLSStreamingSessionURLMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.getHLSStreamingSessionURL.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.getHLSStreamingSessionURL.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.getHLSStreamingSessionURL.post>[0]
      options?: Parameters<typeof client.getHLSStreamingSessionURL.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGetHLSStreamingSessionURLMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.getHLSStreamingSessionURL.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGetHLSStreamingSessionURL<
  TError = Exclude<
    Awaited<ReturnType<typeof client.getHLSStreamingSessionURL.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.getHLSStreamingSessionURL.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.getHLSStreamingSessionURL.post>[0]
            options?: Parameters<typeof client.getHLSStreamingSessionURL.post>[1]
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
    const mutationDefaults = getPostGetHLSStreamingSessionURLMutationOptions<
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

export function getPostGetImagesMutationKey() {
  return ['getImages', '/getImages', 'POST'] as const
}

export function getPostGetImagesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.getImages.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.getImages.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.getImages.post>[0]
      options?: Parameters<typeof client.getImages.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGetImagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.getImages.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGetImages<
  TError = Exclude<Awaited<ReturnType<typeof client.getImages.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.getImages.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.getImages.post>[0]
            options?: Parameters<typeof client.getImages.post>[1]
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
    const mutationDefaults = getPostGetImagesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostGetMediaForFragmentListMutationKey() {
  return ['getMediaForFragmentList', '/getMediaForFragmentList', 'POST'] as const
}

export function getPostGetMediaForFragmentListMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.getMediaForFragmentList.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.getMediaForFragmentList.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.getMediaForFragmentList.post>[0]
      options?: Parameters<typeof client.getMediaForFragmentList.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGetMediaForFragmentListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.getMediaForFragmentList.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGetMediaForFragmentList<
  TError = Exclude<Awaited<ReturnType<typeof client.getMediaForFragmentList.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.getMediaForFragmentList.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.getMediaForFragmentList.post>[0]
            options?: Parameters<typeof client.getMediaForFragmentList.post>[1]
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
    const mutationDefaults = getPostGetMediaForFragmentListMutationOptions<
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

export function getPostListFragmentsMutationKey() {
  return ['listFragments', '/listFragments', 'POST'] as const
}

export function getPostListFragmentsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.listFragments.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.listFragments.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.listFragments.post>[0]
      options?: Parameters<typeof client.listFragments.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostListFragmentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.listFragments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostListFragments<
  TError = Exclude<Awaited<ReturnType<typeof client.listFragments.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.listFragments.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.listFragments.post>[0]
            options?: Parameters<typeof client.listFragments.post>[1]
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
    const mutationDefaults = getPostListFragmentsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
