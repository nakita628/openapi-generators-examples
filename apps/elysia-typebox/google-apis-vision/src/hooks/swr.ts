import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getV1p1beta1Key() {
  return ['v1p1beta1'] as const
}

export function getPostV1p1beta1FilesAnnotateKey() {
  return ['v1p1beta1', '/v1p1beta1/files:annotate', 'POST'] as const
}

export function usePostV1p1beta1FilesAnnotate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1p1beta1)['files:annotate']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1p1beta1)['files:annotate']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1p1beta1)['files:annotate']['post']>[0]
      options?: Parameters<(typeof client.v1p1beta1)['files:annotate']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1p1beta1FilesAnnotateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1p1beta1)['files:annotate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1p1beta1)['files:annotate']['post']>[0]
        options?: Parameters<(typeof client.v1p1beta1)['files:annotate']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1p1beta1)['files:annotate']['post']>[0]
            options?: Parameters<(typeof client.v1p1beta1)['files:annotate']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1p1beta1['files:annotate'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1p1beta1FilesAsyncBatchAnnotateKey() {
  return ['v1p1beta1', '/v1p1beta1/files:asyncBatchAnnotate', 'POST'] as const
}

export function usePostV1p1beta1FilesAsyncBatchAnnotate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1p1beta1)['files:asyncBatchAnnotate']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1p1beta1)['files:asyncBatchAnnotate']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1p1beta1)['files:asyncBatchAnnotate']['post']>[0]
      options?: Parameters<(typeof client.v1p1beta1)['files:asyncBatchAnnotate']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1p1beta1FilesAsyncBatchAnnotateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1p1beta1)['files:asyncBatchAnnotate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1p1beta1)['files:asyncBatchAnnotate']['post']>[0]
        options?: Parameters<(typeof client.v1p1beta1)['files:asyncBatchAnnotate']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1p1beta1)['files:asyncBatchAnnotate']['post']>[0]
            options?: Parameters<(typeof client.v1p1beta1)['files:asyncBatchAnnotate']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1p1beta1['files:asyncBatchAnnotate'].post(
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

export function getPostV1p1beta1ImagesAnnotateKey() {
  return ['v1p1beta1', '/v1p1beta1/images:annotate', 'POST'] as const
}

export function usePostV1p1beta1ImagesAnnotate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1p1beta1)['images:annotate']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1p1beta1)['images:annotate']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1p1beta1)['images:annotate']['post']>[0]
      options?: Parameters<(typeof client.v1p1beta1)['images:annotate']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1p1beta1ImagesAnnotateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1p1beta1)['images:annotate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1p1beta1)['images:annotate']['post']>[0]
        options?: Parameters<(typeof client.v1p1beta1)['images:annotate']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1p1beta1)['images:annotate']['post']>[0]
            options?: Parameters<(typeof client.v1p1beta1)['images:annotate']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1p1beta1['images:annotate'].post(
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

export function getPostV1p1beta1ImagesAsyncBatchAnnotateKey() {
  return ['v1p1beta1', '/v1p1beta1/images:asyncBatchAnnotate', 'POST'] as const
}

export function usePostV1p1beta1ImagesAsyncBatchAnnotate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1p1beta1)['images:asyncBatchAnnotate']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1p1beta1)['images:asyncBatchAnnotate']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1p1beta1)['images:asyncBatchAnnotate']['post']>[0]
      options?: Parameters<(typeof client.v1p1beta1)['images:asyncBatchAnnotate']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1p1beta1ImagesAsyncBatchAnnotateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1p1beta1)['images:asyncBatchAnnotate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1p1beta1)['images:asyncBatchAnnotate']['post']>[0]
        options?: Parameters<(typeof client.v1p1beta1)['images:asyncBatchAnnotate']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1p1beta1)['images:asyncBatchAnnotate']['post']>[0]
            options?: Parameters<(typeof client.v1p1beta1)['images:asyncBatchAnnotate']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1p1beta1['images:asyncBatchAnnotate'].post(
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

export function getPostV1p1beta1ParentFilesAnnotateKey() {
  return ['v1p1beta1', '/v1p1beta1/{parent}/files:annotate', 'POST'] as const
}

export function usePostV1p1beta1ParentFilesAnnotate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1p1beta1>['files:annotate']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1p1beta1>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1p1beta1>['files:annotate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1p1beta1>['files:annotate']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1p1beta1>['files:annotate']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1p1beta1ParentFilesAnnotateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1p1beta1>['files:annotate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1p1beta1>['files:annotate']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1p1beta1>['files:annotate']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1p1beta1>['files:annotate']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1p1beta1>['files:annotate']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .v1p1beta1(params)
          ['files:annotate'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1p1beta1ParentFilesAsyncBatchAnnotateKey() {
  return ['v1p1beta1', '/v1p1beta1/{parent}/files:asyncBatchAnnotate', 'POST'] as const
}

export function usePostV1p1beta1ParentFilesAsyncBatchAnnotate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1p1beta1>['files:asyncBatchAnnotate']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1p1beta1>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1p1beta1>['files:asyncBatchAnnotate']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1p1beta1>['files:asyncBatchAnnotate']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.v1p1beta1>['files:asyncBatchAnnotate']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1p1beta1ParentFilesAsyncBatchAnnotateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1p1beta1>['files:asyncBatchAnnotate']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1p1beta1>['files:asyncBatchAnnotate']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.v1p1beta1>['files:asyncBatchAnnotate']['post']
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
            body: Parameters<
              ReturnType<typeof client.v1p1beta1>['files:asyncBatchAnnotate']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1p1beta1>['files:asyncBatchAnnotate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .v1p1beta1(params)
          ['files:asyncBatchAnnotate'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1p1beta1ParentImagesAnnotateKey() {
  return ['v1p1beta1', '/v1p1beta1/{parent}/images:annotate', 'POST'] as const
}

export function usePostV1p1beta1ParentImagesAnnotate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1p1beta1>['images:annotate']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1p1beta1>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1p1beta1>['images:annotate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1p1beta1>['images:annotate']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1p1beta1>['images:annotate']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1p1beta1ParentImagesAnnotateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1p1beta1>['images:annotate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1p1beta1>['images:annotate']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1p1beta1>['images:annotate']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1p1beta1>['images:annotate']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1p1beta1>['images:annotate']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .v1p1beta1(params)
          ['images:annotate'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1p1beta1ParentImagesAsyncBatchAnnotateKey() {
  return ['v1p1beta1', '/v1p1beta1/{parent}/images:asyncBatchAnnotate', 'POST'] as const
}

export function usePostV1p1beta1ParentImagesAsyncBatchAnnotate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1p1beta1>['images:asyncBatchAnnotate']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1p1beta1>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1p1beta1>['images:asyncBatchAnnotate']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1p1beta1>['images:asyncBatchAnnotate']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1p1beta1>['images:asyncBatchAnnotate']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1p1beta1ParentImagesAsyncBatchAnnotateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1p1beta1>['images:asyncBatchAnnotate']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1p1beta1>['images:asyncBatchAnnotate']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1p1beta1>['images:asyncBatchAnnotate']['post']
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
            body: Parameters<
              ReturnType<typeof client.v1p1beta1>['images:asyncBatchAnnotate']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1p1beta1>['images:asyncBatchAnnotate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .v1p1beta1(params)
          ['images:asyncBatchAnnotate'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
