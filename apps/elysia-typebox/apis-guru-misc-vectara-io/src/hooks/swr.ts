import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getV1Key() {
  return ['v1'] as const
}

export function getPostV1CreateCorpusKey() {
  return ['v1', '/v1/create-corpus', 'POST'] as const
}

export function usePostV1CreateCorpus<
  TError = Exclude<Awaited<ReturnType<(typeof client.v1)['create-corpus']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['create-corpus']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1)['create-corpus']['post']>[0]
      options: Parameters<(typeof client.v1)['create-corpus']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1CreateCorpusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1)['create-corpus']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1)['create-corpus']['post']>[0]
        options: Parameters<(typeof client.v1)['create-corpus']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1)['create-corpus']['post']>[0]
            options: Parameters<(typeof client.v1)['create-corpus']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1['create-corpus'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1DeleteCorpusKey() {
  return ['v1', '/v1/delete-corpus', 'POST'] as const
}

export function usePostV1DeleteCorpus<
  TError = Exclude<Awaited<ReturnType<(typeof client.v1)['delete-corpus']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['delete-corpus']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1)['delete-corpus']['post']>[0]
      options: Parameters<(typeof client.v1)['delete-corpus']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DeleteCorpusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1)['delete-corpus']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1)['delete-corpus']['post']>[0]
        options: Parameters<(typeof client.v1)['delete-corpus']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1)['delete-corpus']['post']>[0]
            options: Parameters<(typeof client.v1)['delete-corpus']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1['delete-corpus'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1DeleteDocKey() {
  return ['v1', '/v1/delete-doc', 'POST'] as const
}

export function usePostV1DeleteDoc<
  TError = Exclude<Awaited<ReturnType<(typeof client.v1)['delete-doc']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client.v1)['delete-doc']['post']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1)['delete-doc']['post']>[0]
      options: Parameters<(typeof client.v1)['delete-doc']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DeleteDocKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1)['delete-doc']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1)['delete-doc']['post']>[0]
        options: Parameters<(typeof client.v1)['delete-doc']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1)['delete-doc']['post']>[0]
            options: Parameters<(typeof client.v1)['delete-doc']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1['delete-doc'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1IndexKey() {
  return ['v1', '/v1/index', 'POST'] as const
}

export function usePostV1Index<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.index.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.index.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.index.post>[0]
      options: Parameters<typeof client.v1.index.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1IndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.index.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.index.post>[0]
        options: Parameters<typeof client.v1.index.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.index.post>[0]
            options: Parameters<typeof client.v1.index.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.index.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ListCorporaKey() {
  return ['v1', '/v1/list-corpora', 'POST'] as const
}

export function usePostV1ListCorpora<
  TError = Exclude<Awaited<ReturnType<(typeof client.v1)['list-corpora']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['list-corpora']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1)['list-corpora']['post']>[0]
      options: Parameters<(typeof client.v1)['list-corpora']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ListCorporaKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1)['list-corpora']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1)['list-corpora']['post']>[0]
        options: Parameters<(typeof client.v1)['list-corpora']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1)['list-corpora']['post']>[0]
            options: Parameters<(typeof client.v1)['list-corpora']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1['list-corpora'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1QueryKey() {
  return ['v1', '/v1/query', 'POST'] as const
}

export function usePostV1Query<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.query.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.query.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.query.post>[0]
      options: Parameters<typeof client.v1.query.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1QueryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.query.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.query.post>[0]
        options: Parameters<typeof client.v1.query.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.query.post>[0]
            options: Parameters<typeof client.v1.query.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.query.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ResetCorpusKey() {
  return ['v1', '/v1/reset-corpus', 'POST'] as const
}

export function usePostV1ResetCorpus<
  TError = Exclude<Awaited<ReturnType<(typeof client.v1)['reset-corpus']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['reset-corpus']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1)['reset-corpus']['post']>[0]
      options: Parameters<(typeof client.v1)['reset-corpus']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ResetCorpusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1)['reset-corpus']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1)['reset-corpus']['post']>[0]
        options: Parameters<(typeof client.v1)['reset-corpus']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1)['reset-corpus']['post']>[0]
            options: Parameters<(typeof client.v1)['reset-corpus']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1['reset-corpus'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1StreamQueryKey() {
  return ['v1', '/v1/stream-query', 'POST'] as const
}

export function usePostV1StreamQuery<
  TError = Exclude<Awaited<ReturnType<(typeof client.v1)['stream-query']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['stream-query']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1)['stream-query']['post']>[0]
      options: Parameters<(typeof client.v1)['stream-query']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1StreamQueryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1)['stream-query']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1)['stream-query']['post']>[0]
        options: Parameters<(typeof client.v1)['stream-query']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1)['stream-query']['post']>[0]
            options: Parameters<(typeof client.v1)['stream-query']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1['stream-query'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1UploadKey() {
  return ['v1', '/v1/upload', 'POST'] as const
}

export function usePostV1Upload<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.upload.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.upload.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.upload.post>[0]
      options: Parameters<typeof client.v1.upload.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1UploadKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.upload.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.upload.post>[0]
        options: Parameters<typeof client.v1.upload.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.upload.post>[0]
            options: Parameters<typeof client.v1.upload.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.upload.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
