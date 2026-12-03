import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getV1Key() {
  return ['v1'] as const
}

export function getPostV1CreateCorpusMutationKey() {
  return ['v1', '/v1/create-corpus', 'POST'] as const
}

export function getPostV1CreateCorpusMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client.v1)['create-corpus']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['create-corpus']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1)['create-corpus']['post']>[0]
      options: Parameters<(typeof client.v1)['create-corpus']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1CreateCorpusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['create-corpus'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1CreateCorpus<
  TError = Exclude<Awaited<ReturnType<(typeof client.v1)['create-corpus']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1)['create-corpus']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v1)['create-corpus']['post']>[0]
            options: Parameters<(typeof client.v1)['create-corpus']['post']>[1]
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
    const mutationDefaults = getPostV1CreateCorpusMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV1DeleteCorpusMutationKey() {
  return ['v1', '/v1/delete-corpus', 'POST'] as const
}

export function getPostV1DeleteCorpusMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client.v1)['delete-corpus']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['delete-corpus']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1)['delete-corpus']['post']>[0]
      options: Parameters<(typeof client.v1)['delete-corpus']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1DeleteCorpusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['delete-corpus'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1DeleteCorpus<
  TError = Exclude<Awaited<ReturnType<(typeof client.v1)['delete-corpus']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1)['delete-corpus']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v1)['delete-corpus']['post']>[0]
            options: Parameters<(typeof client.v1)['delete-corpus']['post']>[1]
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
    const mutationDefaults = getPostV1DeleteCorpusMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV1DeleteDocMutationKey() {
  return ['v1', '/v1/delete-doc', 'POST'] as const
}

export function getPostV1DeleteDocMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client.v1)['delete-doc']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client.v1)['delete-doc']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client.v1)['delete-doc']['post']>[0]
      options: Parameters<(typeof client.v1)['delete-doc']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1DeleteDocMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['delete-doc'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1DeleteDoc<
  TError = Exclude<Awaited<ReturnType<(typeof client.v1)['delete-doc']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1)['delete-doc']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v1)['delete-doc']['post']>[0]
            options: Parameters<(typeof client.v1)['delete-doc']['post']>[1]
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
    const mutationDefaults = getPostV1DeleteDocMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV1IndexMutationKey() {
  return ['v1', '/v1/index', 'POST'] as const
}

export function getPostV1IndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.index.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.index.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.index.post>[0]
      options: Parameters<typeof client.v1.index.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1IndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.index.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1Index<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.index.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.index.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.index.post>[0]
            options: Parameters<typeof client.v1.index.post>[1]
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
    const mutationDefaults = getPostV1IndexMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV1ListCorporaMutationKey() {
  return ['v1', '/v1/list-corpora', 'POST'] as const
}

export function getPostV1ListCorporaMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client.v1)['list-corpora']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['list-corpora']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1)['list-corpora']['post']>[0]
      options: Parameters<(typeof client.v1)['list-corpora']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ListCorporaMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['list-corpora'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1ListCorpora<
  TError = Exclude<Awaited<ReturnType<(typeof client.v1)['list-corpora']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1)['list-corpora']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v1)['list-corpora']['post']>[0]
            options: Parameters<(typeof client.v1)['list-corpora']['post']>[1]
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
    const mutationDefaults = getPostV1ListCorporaMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV1QueryMutationKey() {
  return ['v1', '/v1/query', 'POST'] as const
}

export function getPostV1QueryMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.query.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.query.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.query.post>[0]
      options: Parameters<typeof client.v1.query.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1QueryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.query.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1Query<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.query.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.query.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.query.post>[0]
            options: Parameters<typeof client.v1.query.post>[1]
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
    const mutationDefaults = getPostV1QueryMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV1ResetCorpusMutationKey() {
  return ['v1', '/v1/reset-corpus', 'POST'] as const
}

export function getPostV1ResetCorpusMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client.v1)['reset-corpus']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['reset-corpus']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1)['reset-corpus']['post']>[0]
      options: Parameters<(typeof client.v1)['reset-corpus']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ResetCorpusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['reset-corpus'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1ResetCorpus<
  TError = Exclude<Awaited<ReturnType<(typeof client.v1)['reset-corpus']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1)['reset-corpus']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v1)['reset-corpus']['post']>[0]
            options: Parameters<(typeof client.v1)['reset-corpus']['post']>[1]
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
    const mutationDefaults = getPostV1ResetCorpusMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV1StreamQueryMutationKey() {
  return ['v1', '/v1/stream-query', 'POST'] as const
}

export function getPostV1StreamQueryMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client.v1)['stream-query']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['stream-query']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1)['stream-query']['post']>[0]
      options: Parameters<(typeof client.v1)['stream-query']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1StreamQueryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['stream-query'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1StreamQuery<
  TError = Exclude<Awaited<ReturnType<(typeof client.v1)['stream-query']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1)['stream-query']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v1)['stream-query']['post']>[0]
            options: Parameters<(typeof client.v1)['stream-query']['post']>[1]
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
    const mutationDefaults = getPostV1StreamQueryMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV1UploadMutationKey() {
  return ['v1', '/v1/upload', 'POST'] as const
}

export function getPostV1UploadMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.upload.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.upload.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.upload.post>[0]
      options: Parameters<typeof client.v1.upload.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1UploadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.upload.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1Upload<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.upload.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.upload.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.upload.post>[0]
            options: Parameters<typeof client.v1.upload.post>[1]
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
    const mutationDefaults = getPostV1UploadMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
