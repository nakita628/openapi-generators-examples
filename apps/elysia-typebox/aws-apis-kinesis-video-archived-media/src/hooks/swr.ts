import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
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

export function getPostGetClipKey() {
  return ['getClip', '/getClip', 'POST'] as const
}

export function usePostGetClip<
  TError = Exclude<Awaited<ReturnType<typeof client.getClip.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.getClip.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.getClip.post>[0]
      options?: Parameters<typeof client.getClip.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGetClipKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.getClip.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.getClip.post>[0]
        options?: Parameters<typeof client.getClip.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.getClip.post>[0]
            options?: Parameters<typeof client.getClip.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.getClip.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGetDASHStreamingSessionURLKey() {
  return ['getDASHStreamingSessionURL', '/getDASHStreamingSessionURL', 'POST'] as const
}

export function usePostGetDASHStreamingSessionURL<
  TError = Exclude<
    Awaited<ReturnType<typeof client.getDASHStreamingSessionURL.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.getDASHStreamingSessionURL.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.getDASHStreamingSessionURL.post>[0]
      options?: Parameters<typeof client.getDASHStreamingSessionURL.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGetDASHStreamingSessionURLKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.getDASHStreamingSessionURL.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.getDASHStreamingSessionURL.post>[0]
        options?: Parameters<typeof client.getDASHStreamingSessionURL.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.getDASHStreamingSessionURL.post>[0]
            options?: Parameters<typeof client.getDASHStreamingSessionURL.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.getDASHStreamingSessionURL.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGetHLSStreamingSessionURLKey() {
  return ['getHLSStreamingSessionURL', '/getHLSStreamingSessionURL', 'POST'] as const
}

export function usePostGetHLSStreamingSessionURL<
  TError = Exclude<
    Awaited<ReturnType<typeof client.getHLSStreamingSessionURL.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.getHLSStreamingSessionURL.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.getHLSStreamingSessionURL.post>[0]
      options?: Parameters<typeof client.getHLSStreamingSessionURL.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGetHLSStreamingSessionURLKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.getHLSStreamingSessionURL.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.getHLSStreamingSessionURL.post>[0]
        options?: Parameters<typeof client.getHLSStreamingSessionURL.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.getHLSStreamingSessionURL.post>[0]
            options?: Parameters<typeof client.getHLSStreamingSessionURL.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.getHLSStreamingSessionURL.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGetImagesKey() {
  return ['getImages', '/getImages', 'POST'] as const
}

export function usePostGetImages<
  TError = Exclude<Awaited<ReturnType<typeof client.getImages.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.getImages.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.getImages.post>[0]
      options?: Parameters<typeof client.getImages.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGetImagesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.getImages.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.getImages.post>[0]
        options?: Parameters<typeof client.getImages.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.getImages.post>[0]
            options?: Parameters<typeof client.getImages.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.getImages.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGetMediaForFragmentListKey() {
  return ['getMediaForFragmentList', '/getMediaForFragmentList', 'POST'] as const
}

export function usePostGetMediaForFragmentList<
  TError = Exclude<Awaited<ReturnType<typeof client.getMediaForFragmentList.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.getMediaForFragmentList.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.getMediaForFragmentList.post>[0]
      options?: Parameters<typeof client.getMediaForFragmentList.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGetMediaForFragmentListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.getMediaForFragmentList.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.getMediaForFragmentList.post>[0]
        options?: Parameters<typeof client.getMediaForFragmentList.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.getMediaForFragmentList.post>[0]
            options?: Parameters<typeof client.getMediaForFragmentList.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.getMediaForFragmentList.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostListFragmentsKey() {
  return ['listFragments', '/listFragments', 'POST'] as const
}

export function usePostListFragments<
  TError = Exclude<Awaited<ReturnType<typeof client.listFragments.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.listFragments.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.listFragments.post>[0]
      options?: Parameters<typeof client.listFragments.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostListFragmentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.listFragments.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.listFragments.post>[0]
        options?: Parameters<typeof client.listFragments.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.listFragments.post>[0]
            options?: Parameters<typeof client.listFragments.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.listFragments.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
